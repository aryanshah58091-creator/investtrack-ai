"""
InvestTrack AI — Indian Tax-Loss Harvesting & Capital Gains Optimizer.
Compliant with Union Budget 2024 Amendments to the Indian Income Tax Act, 1961:
- Section 111A: Short-Term Capital Gains (STCG) on Equity taxed at 20.0% (holding <= 365 days).
- Section 112A: Long-Term Capital Gains (LTCG) on Equity taxed at 12.5% (holding > 365 days).
- Annual LTCG Exemption: ₹1,25,000 per financial year.
- Section 70 & 71: Inter-head and intra-head set-off rules (STCL offsets STCG/LTCG; LTCL offsets only LTCG).
- Section 74: Carry-forward of unabsorbed capital losses for up to 8 Assessment Years.
"""

import datetime
from decimal import Decimal
from django.utils import timezone
from apps.portfolio.models import Portfolio, Holding, Transaction
from apps.stocks.services import StockDataService
from apps.stocks.indian_stocks import resolve_symbol

# Smart replacement peers to maintain sector exposure without violating commercial substance
SMART_SECTOR_SWAPS = {
    # Banking & Financials
    'HDFCBANK.NS': {'symbol': 'ICICIBANK.NS', 'name': 'ICICI Bank Limited', 'rationale': 'Preserves Tier-1 private banking core with lower valuation multiple.'},
    'ICICIBANK.NS': {'symbol': 'HDFCBANK.NS', 'name': 'HDFC Bank Limited', 'rationale': 'Swaps into largest private lender with deep CASA franchise.'},
    'SBIN.NS': {'symbol': 'BANKBEES.NS', 'name': 'Nippon India ETF Bank BeES', 'rationale': 'Replaces single-PSU credit risk with diversified banking index basket.'},
    'KOTAKBANK.NS': {'symbol': 'AXISBANK.NS', 'name': 'Axis Bank Limited', 'rationale': 'Maintains private banking weight with strong retail credit growth.'},
    'AXISBANK.NS': {'symbol': 'ICICIBANK.NS', 'name': 'ICICI Bank Limited', 'rationale': 'Upgrades into top-performing private corporate and retail franchise.'},
    'BAJFINANCE.NS': {'symbol': 'BAJAJFINSV.NS', 'name': 'Bajaj Finserv Limited', 'rationale': 'Maintains retail lending and insurance conglomerate exposure.'},

    # Information Technology
    'TCS.NS': {'symbol': 'INFY.NS', 'name': 'Infosys Limited', 'rationale': 'Preserves Tier-1 digital IT services exposure with strong dividend yield.'},
    'INFY.NS': {'symbol': 'TCS.NS', 'name': 'Tata Consultancy Services', 'rationale': 'Swaps into industry leader with resilient operating margins.'},
    'WIPRO.NS': {'symbol': 'HCLTECH.NS', 'name': 'HCL Technologies Limited', 'rationale': 'Shifts into high-growth engineering R&D and digital IT services.'},
    'HCLTECH.NS': {'symbol': 'ITBEES.NS', 'name': 'Nippon India ETF Nifty IT', 'rationale': 'Converts single-vendor IT risk into passive Nifty IT index basket.'},

    # Auto & Manufacturing
    'TMPV.NS': {'symbol': 'M&M.NS', 'name': 'Mahindra & Mahindra Limited', 'rationale': 'Preserves automotive and SUV dominance with farm equipment tailwinds.'},
    'TATAMOTORS.NS': {'symbol': 'M&M.NS', 'name': 'Mahindra & Mahindra Limited', 'rationale': 'Preserves automotive exposure with high domestic market share.'},
    'MARUTI.NS': {'symbol': 'M&M.NS', 'name': 'Mahindra & Mahindra Limited', 'rationale': 'Maintains passenger vehicle allocation with premium SUV growth.'},

    # Energy, Oil & Conglomerates
    'RELIANCE.NS': {'symbol': 'NIFTYBEES.NS', 'name': 'Nippon India ETF Nifty 50 BeES', 'rationale': 'Maintains large-cap index anchor while harvesting single-stock loss.'},
    'ONGC.NS': {'symbol': 'OIL.NS', 'name': 'Oil India Limited', 'rationale': 'Preserves upstream crude exploration exposure with attractive dividend yield.'},

    # Metals & Commodities
    'TATASTEEL.NS': {'symbol': 'JSWSTEEL.NS', 'name': 'JSW Steel Limited', 'rationale': 'Maintains integrated domestic steel manufacturing capacity.'},
    'JSWSTEEL.NS': {'symbol': 'TATASTEEL.NS', 'name': 'Tata Steel Limited', 'rationale': 'Swaps into global mining and automotive-grade steel producer.'},
    'HINDALCO.NS': {'symbol': 'VEDL.NS', 'name': 'Vedanta Limited', 'rationale': 'Preserves non-ferrous aluminum and copper commodity exposure.'},

    # FMCG & Consumption
    'HINDUNILVR.NS': {'symbol': 'ITC.NS', 'name': 'ITC Limited', 'rationale': 'Maintains defensive consumer FMCG allocation with higher dividend payout.'},
    'ITC.NS': {'symbol': 'HINDUNILVR.NS', 'name': 'Hindustan Unilever Limited', 'rationale': 'Shifts into pure-play rural and urban personal care FMCG leader.'},
    'ETERNAL.NS': {'symbol': 'SWIGGY.NS', 'name': 'Swiggy Limited', 'rationale': 'Preserves food delivery and quick-commerce duopoly sector allocation.'},

    # Healthcare & Pharma
    'SUNPHARMA.NS': {'symbol': 'CIPLA.NS', 'name': 'Cipla Limited', 'rationale': 'Maintains respiratory and chronic pharmaceutical formulation pipeline.'},
    'CIPLA.NS': {'symbol': 'DRREDDY.NS', 'name': "Dr. Reddy's Laboratories", 'rationale': 'Preserves global generics and biosimilar development exposure.'},

    # Defense & Capital Goods
    'HAL.NS': {'symbol': 'BEL.NS', 'name': 'Bharat Electronics Limited', 'rationale': 'Maintains sovereign defense indigenization order book exposure.'},
    'BEL.NS': {'symbol': 'HAL.NS', 'name': 'Hindustan Aeronautics Limited', 'rationale': 'Maintains aerospace defense and fighter jet manufacturing backlog.'},
    'LT.NS': {'symbol': 'NIFTYBEES.NS', 'name': 'Nippon India ETF Nifty 50 BeES', 'rationale': 'Diversifies mega-infrastructure engineering risk across Nifty index.'},
}


class TaxLossHarvestingService:
    """Institutional Indian Tax Optimization & Harvesting Engine."""

    STCG_RATE = Decimal('0.20')    # 20% Section 111A (Union Budget 2024)
    LTCG_RATE = Decimal('0.125')   # 12.5% Section 112A (Union Budget 2024)
    LTCG_EXEMPTION = Decimal('125000')  # ₹1,25,000 annual exemption

    def __init__(self, user):
        self.user = user

    def calculate_harvesting_opportunities(self) -> dict:
        """Scan active portfolio holdings and transactions to produce a complete tax-loss harvesting audit."""
        portfolio, _ = Portfolio.objects.get_or_create(user=self.user)
        holdings = list(portfolio.holdings.filter(quantity__gt=0))

        # 1. Determine Current Indian Financial Year (April 1 - March 31)
        today = datetime.date.today()
        if today.month >= 4:
            current_fy = f"FY {today.year}-{str(today.year + 1)[-2:]}"
            fy_start = datetime.date(today.year, 4, 1)
            fy_end = datetime.date(today.year + 1, 3, 31)
        else:
            current_fy = f"FY {today.year - 1}-{str(today.year)[-2:]}"
            fy_start = datetime.date(today.year - 1, 4, 1)
            fy_end = datetime.date(today.year, 3, 31)

        days_remaining = max(0, (fy_end - today).days)

        # 2. Compute Realized Capital Gains from Transactions in Current FY
        realized_stcg = Decimal('0')
        realized_ltcg = Decimal('0')

        sell_txs = Transaction.objects.filter(
            portfolio=portfolio,
            transaction_type=Transaction.SELL,
            transaction_date__gte=fy_start,
            transaction_date__lte=fy_end
        )

        for tx in sell_txs:
            # Find matching earlier buy transactions to compute exact holding days
            matching_buy = Transaction.objects.filter(
                portfolio=portfolio,
                symbol=tx.symbol,
                transaction_type=Transaction.BUY,
                transaction_date__lte=tx.transaction_date
            ).order_by('transaction_date').first()

            buy_price = matching_buy.price if matching_buy else (tx.price * Decimal('0.90'))
            buy_date = matching_buy.transaction_date if matching_buy else (tx.transaction_date - datetime.timedelta(days=90))
            holding_days = (tx.transaction_date - buy_date).days

            gain = (tx.price - buy_price) * tx.quantity
            if holding_days > 365:
                realized_ltcg += gain
            else:
                realized_stcg += gain

        # 3. Analyze Current Holdings for Unrealized Losses (Harvesting Opportunities)
        harvest_candidates = []
        unrealized_gains_stcg = Decimal('0')
        unrealized_gains_ltcg = Decimal('0')
        total_potential_stcl = Decimal('0')
        total_potential_ltcl = Decimal('0')

        for h in holdings:
            sym = resolve_symbol(h.symbol)
            qty = Decimal(str(h.quantity))
            avg_buy = Decimal(str(h.avg_buy_price))
            curr_price = Decimal(str(h.current_price))

            # Always fetch real-time market quote to evaluate true mark-to-market tax P&L
            quote = StockDataService.get_quote(sym)
            live_p = float(quote.get('price') or 0)
            if live_p > 0:
                curr_price = Decimal(str(live_p))
                h.current_price = curr_price
                try:
                    h.save(update_fields=['current_price'])
                except Exception:
                    pass

            invested = qty * avg_buy
            curr_val = qty * curr_price
            pnl = curr_val - invested

            # Estimate holding period from oldest buy transaction or fallback
            first_buy = Transaction.objects.filter(
                portfolio=portfolio,
                symbol=h.symbol,
                transaction_type=Transaction.BUY
            ).order_by('transaction_date').first()

            if first_buy:
                holding_days = max(1, (today - first_buy.transaction_date).days)
                purchase_date_str = first_buy.transaction_date.strftime('%d %b %Y')
            else:
                holding_days = 90  # Default short-term
                purchase_date_str = "Recent Allocation"

            is_long_term = holding_days > 365

            if pnl < 0:
                # Unrealized Loss Candidate!
                loss_amount = abs(pnl)
                tax_rate = self.LTCG_RATE if is_long_term else self.STCG_RATE
                potential_tax_saved = loss_amount * tax_rate

                if is_long_term:
                    total_potential_ltcl += loss_amount
                else:
                    total_potential_stcl += loss_amount

                # Find Smart Replacement Swap
                swap_info = SMART_SECTOR_SWAPS.get(sym, {
                    'symbol': 'NIFTYBEES.NS',
                    'name': 'Nippon India ETF Nifty 50 BeES',
                    'rationale': 'Diversifies capital into Nifty 50 index ETF while locking in the tax loss benefit.'
                })

                harvest_candidates.append({
                    'symbol': sym,
                    'company_name': h.company_name or sym,
                    'quantity': float(qty),
                    'avg_buy_price': round(float(avg_buy), 2),
                    'current_price': round(float(curr_price), 2),
                    'invested_amount': round(float(invested), 2),
                    'current_value': round(float(curr_val), 2),
                    'unrealized_loss': round(float(loss_amount), 2),
                    'loss_pct': round(float((pnl / invested) * 100), 2) if invested > 0 else 0.0,
                    'holding_days': holding_days,
                    'purchase_date': purchase_date_str,
                    'classification': 'LTCG (Long-Term)' if is_long_term else 'STCG (Short-Term)',
                    'tax_rate_pct': float(tax_rate * 100),
                    'applicable_section': 'Section 112A (12.5%)' if is_long_term else 'Section 111A (20.0%)',
                    'estimated_tax_savings': round(float(potential_tax_saved), 2),
                    'smart_swap': swap_info,
                    'priority': 'HIGH' if loss_amount >= 10000 else 'MEDIUM'
                })
            else:
                if is_long_term:
                    unrealized_gains_ltcg += pnl
                else:
                    unrealized_gains_stcg += pnl

        # Sort harvest opportunities by highest tax savings first
        harvest_candidates.sort(key=lambda x: x['estimated_tax_savings'], reverse=True)

        # 4. Tax Calculation Engine (Before vs. After Harvesting)
        # Without Harvesting:
        tax_on_stcg_before = max(Decimal('0'), realized_stcg) * self.STCG_RATE
        taxable_ltcg_before = max(Decimal('0'), realized_ltcg - self.LTCG_EXEMPTION)
        tax_on_ltcg_before = taxable_ltcg_before * self.LTCG_RATE
        total_tax_liability_before = tax_on_stcg_before + tax_on_ltcg_before

        # With Harvesting (Simulated full execution of identified candidates):
        # STCL offsets STCG first, then remaining offsets taxable LTCG
        net_stcg_after = max(Decimal('0'), realized_stcg - total_potential_stcl)
        excess_stcl = max(Decimal('0'), total_potential_stcl - realized_stcg)

        # LTCL offsets only LTCG
        net_ltcg_after = max(Decimal('0'), (realized_ltcg - total_potential_ltcl) - excess_stcl)
        taxable_ltcg_after = max(Decimal('0'), net_ltcg_after - self.LTCG_EXEMPTION)

        tax_on_stcg_after = net_stcg_after * self.STCG_RATE
        tax_on_ltcg_after = taxable_ltcg_after * self.LTCG_RATE
        total_tax_liability_after = tax_on_stcg_after + tax_on_ltcg_after

        # Total direct cash saved in taxes
        direct_tax_saved = total_tax_liability_before - total_tax_liability_after

        # If user has no realized gains this year, the harvested losses are banked for carry-forward
        # Total potential savings across upcoming gains:
        potential_future_savings = (total_potential_stcl * self.STCG_RATE) + (total_potential_ltcl * self.LTCG_RATE)
        display_savings = direct_tax_saved if direct_tax_saved > 0 else potential_future_savings

        return {
            'financial_year': current_fy,
            'fy_deadline': fy_end.strftime('%d %B %Y'),
            'days_remaining': days_remaining,
            'summary': {
                'total_harvestable_loss': round(float(total_potential_stcl + total_potential_ltcl), 2),
                'short_term_loss_available': round(float(total_potential_stcl), 2),
                'long_term_loss_available': round(float(total_potential_ltcl), 2),
                'potential_tax_savings': round(float(display_savings), 2),
                'direct_current_year_saving': round(float(direct_tax_saved), 2),
                'future_carry_forward_saving': round(float(potential_future_savings), 2),
                'realized_stcg': round(float(realized_stcg), 2),
                'realized_ltcg': round(float(realized_ltcg), 2),
                'tax_liability_before_harvest': round(float(total_tax_liability_before), 2),
                'tax_liability_after_harvest': round(float(total_tax_liability_after), 2),
                'candidates_count': len(harvest_candidates),
            },
            'statutory_rules': {
                'stcg_rate': '20.0% (Section 111A - Union Budget 2024)',
                'ltcg_rate': '12.5% (Section 112A - Union Budget 2024)',
                'ltcg_exemption': '₹1,25,000 per Financial Year',
                'set_off_rule': 'STCL can offset both STCG and LTCG. LTCL can only offset LTCG.',
                'carry_forward_limit': '8 Assessment Years (Section 74) when ITR is filed by due date.',
            },
            'harvest_opportunities': harvest_candidates,
            'action_checklist': [
                {
                    'step': 1,
                    'title': 'Execute Loss Selling',
                    'detail': 'Sell the identified loss-making lots on NSE/BSE before March 31 to trigger capital loss realization.'
                },
                {
                    'step': 2,
                    'title': 'Reinvest in Smart Swaps',
                    'detail': 'Simultaneously deploy proceeds into the suggested correlated peer or index ETF to avoid missing market rebounds.'
                },
                {
                    'step': 3,
                    'title': 'File ITR Schedule CG',
                    'detail': 'Declare the set-offs in Schedule CG of ITR-2 or ITR-3 to adjust against taxable gains or register loss carry-forward.'
                }
            ],
            'disclaimer': (
                "Tax calculations are generated under the Indian Income Tax Act, 1961 as amended by Finance Act 2024. "
                "Calculations assume individual resident status and exclude applicable surcharge and 4% Health & Education Cess. "
                "Consult a licensed Chartered Accountant (CA) before submitting official tax returns."
            )
        }
