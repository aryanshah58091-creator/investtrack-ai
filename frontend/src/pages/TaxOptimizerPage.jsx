import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { analyticsAPI } from '../api';
import toast from 'react-hot-toast';
import {
  Receipt,
  ShieldCheck,
  TrendingDown,
  ArrowRightLeft,
  Calendar,
  AlertCircle,
  Copy,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  Info,
  DollarSign,
  Sparkles,
  HelpCircle,
  Sliders,
  ChevronRight,
  Loader2,
} from 'lucide-react';

export default function TaxOptimizerPage() {
  const [selectedStocks, setSelectedStocks] = useState({});
  const [hasUserToggled, setHasUserToggled] = useState(false);

  const {
    data: taxData,
    isLoading,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['tax-loss-harvesting'],
    queryFn: async () => {
      const res = await analyticsAPI.getTaxHarvesting();
      return res.data;
    },
  });

  const opportunities = taxData?.harvest_opportunities || [];

  // Toggle selection for individual harvest candidates
  const handleToggle = (symbol) => {
    setSelectedStocks((prev) => {
      const isCurrentlySelected = prev[symbol] !== undefined ? prev[symbol] : true;
      return {
        ...prev,
        [symbol]: !isCurrentlySelected,
      };
    });
    setHasUserToggled(true);
  };

  const handleSelectAll = (select) => {
    const updated = {};
    opportunities.forEach((item) => {
      updated[item.symbol] = select;
    });
    setSelectedStocks(updated);
    setHasUserToggled(true);
  };

  // Compute live dynamic savings based on user's active selections
  const computeActiveTotals = () => {
    let totalLossHarvested = 0;
    let totalTaxSavings = 0;
    let activeCandidatesCount = 0;

    opportunities.forEach((item) => {
      const isSelected = selectedStocks[item.symbol] !== undefined ? selectedStocks[item.symbol] : true;
      if (isSelected) {
        totalLossHarvested += item.unrealized_loss;
        totalTaxSavings += item.estimated_tax_savings;
        activeCandidatesCount += 1;
      }
    });

    const baseTaxBefore = taxData?.summary?.tax_liability_before_harvest || 0;
    const simulatedTaxAfter = Math.max(0, baseTaxBefore - totalTaxSavings);

    return {
      totalLossHarvested,
      totalTaxSavings,
      activeCandidatesCount,
      simulatedTaxAfter,
    };
  };

  const activeTotals = computeActiveTotals();

  // Copy structured trade execution sheet to clipboard
  const handleCopyTradeSheet = () => {
    const selectedItems = opportunities.filter(
      (item) => (selectedStocks[item.symbol] !== undefined ? selectedStocks[item.symbol] : true)
    );

    if (selectedItems.length === 0) {
      toast.error('No stocks selected for harvesting.');
      return;
    }

    const lines = [
      `=== INVESTTRACK AI - TAX-LOSS HARVESTING EXECUTION SHEET (${taxData?.financial_year || 'FY 2024-25'}) ===`,
      `Target Deadline: March 31 | Estimated Tax Savings: ₹${activeTotals.totalTaxSavings.toLocaleString('en-IN')}`,
      `--------------------------------------------------------------------------------------------------`,
      `ACTION 1: SELL LOSS LOTS (NSE/BSE)`,
    ];

    selectedItems.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. SELL ${item.quantity} qty of ${item.symbol} (${item.company_name}) at approx ₹${item.current_price} | Loss: ₹${item.unrealized_loss.toLocaleString('en-IN')} (${item.classification})`
      );
    });

    lines.push(`\nACTION 2: REINVEST IN SMART SWAPS (TO AVOID SITTING IN CASH & MAINTAIN SECTOR EXPOSURE)`);
    selectedItems.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. BUY ${item.smart_swap.symbol} (${item.smart_swap.name}) — ${item.smart_swap.rationale}`
      );
    });

    lines.push(`\nStatutory Note: Declare losses in Schedule CG of ITR-2/3 to offset gains or register Section 74 carry-forward.`);

    navigator.clipboard.writeText(lines.join('\n'));
    toast.success('Tax harvesting execution sheet copied to clipboard!');
  };

  if (isLoading) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center' }}>
        <Loader2 className="spinner" size={36} style={{ margin: '0 auto 16px', color: 'var(--accent)' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 600 }}>Analyzing Portfolio for Tax Optimization...</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
          Scanning capital gains, holding durations, and Section 111A/112A set-off opportunities.
        </p>
      </div>
    );
  }

  const summary = taxData?.summary || {};
  const rules = taxData?.statutory_rules || {};

  return (
    <div className="animate-in" style={{ paddingBottom: '40px' }}>
      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', width: '100%' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.04em',
                }}
              >
                <Receipt size={15} /> TAX OPTIMIZER
              </div>
              <span
                style={{
                  background: 'rgba(59, 130, 246, 0.15)',
                  color: '#60a5fa',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                Budget 2024 Compliant
              </span>
            </div>
            <h1 className="page-title" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              Indian Tax-Loss Harvesting & Capital Gains Optimizer
            </h1>
            <p className="page-subtitle" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Identify unrealized capital losses to offset STCG (20%) & LTCG (12.5%) before the March 31 fiscal year-end.
            </p>
          </div>

          {/* Right Header Status Badges */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '8px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.85rem',
              }}
            >
              <Calendar size={16} style={{ color: 'var(--accent)' }} />
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Financial Year: </span>
                <strong style={{ color: 'var(--text-primary)' }}>{taxData?.financial_year}</strong>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '8px',
                padding: '8px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.85rem',
                color: '#f87171',
              }}
            >
              <AlertCircle size={16} />
              <div>
                <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>March 31 Deadline: </span>
                <strong>{taxData?.days_remaining} Days Remaining</strong>
              </div>
            </div>

            <button
              onClick={() => {
                refetch();
                toast.success('Tax analysis refreshed with latest stock prices.');
              }}
              disabled={isFetching}
              className="btn btn-secondary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px' }}
            >
              <RefreshCw size={14} className={isFetching ? 'spinner' : ''} />
              {isFetching ? 'Refreshing...' : 'Re-scan'}
            </button>
          </div>
        </div>
      </div>

      {/* Top Hero KPI Banner: Estimated Direct Cash Tax Savings */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 78, 59, 0.25) 100%)',
          border: '1px solid rgba(16, 185, 129, 0.35)',
          borderRadius: 'var(--radius)',
          padding: '24px 28px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Sparkles size={18} style={{ color: 'var(--green)' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--green)', letterSpacing: '0.04em' }}>
              POTENTIAL FISCAL TAX BENEFIT
            </span>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em' }}>
            ₹{activeTotals.totalTaxSavings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p style={{ fontSize: '0.85rem', color: '#a7f3d0', marginTop: '4px', maxWidth: '620px' }}>
            By strategically harvesting <strong>{activeTotals.activeCandidatesCount} selected position{activeTotals.activeCandidatesCount !== 1 ? 's' : ''}</strong>, 
            you can save up to ₹{activeTotals.totalTaxSavings.toLocaleString('en-IN')} in direct equity capital gains tax 
            or carry forward losses for up to 8 Assessment Years under Section 74.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            onClick={handleCopyTradeSheet}
            className="btn btn-primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              fontWeight: 700,
              fontSize: '0.9rem',
              boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
            }}
          >
            <Copy size={16} /> Copy Harvesting Trade Sheet
          </button>
        </div>
      </div>

      {/* 4 Supporting Financial Metrics */}
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card card">
          <div className="stat-label">Total Harvestable Loss</div>
          <div className="stat-value" style={{ color: 'var(--red)' }}>
            ₹{activeTotals.totalLossHarvested.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="stat-change" style={{ color: 'var(--text-secondary)' }}>
            Across {activeTotals.activeCandidatesCount} active holding{activeTotals.activeCandidatesCount !== 1 ? 's' : ''}
          </div>
          <TrendingDown className="stat-icon" size={48} style={{ color: 'var(--red)' }} />
        </div>

        <div className="stat-card card">
          <div className="stat-label">Short-Term Loss (STCL)</div>
          <div className="stat-value">
            ₹{Number(summary.short_term_loss_available || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <div className="stat-change" style={{ color: 'var(--green)' }}>
            Offsets STCG @ 20.0%
          </div>
          <Receipt className="stat-icon" size={48} style={{ color: 'var(--accent)' }} />
        </div>

        <div className="stat-card card">
          <div className="stat-label">Long-Term Loss (LTCL)</div>
          <div className="stat-value">
            ₹{Number(summary.long_term_loss_available || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <div className="stat-change" style={{ color: 'var(--accent-2)' }}>
            Offsets LTCG @ 12.5%
          </div>
          <ShieldCheck className="stat-icon" size={48} style={{ color: 'var(--accent-2)' }} />
        </div>

        <div className="stat-card card">
          <div className="stat-label">Tax Due (After Harvest)</div>
          <div className="stat-value" style={{ color: activeTotals.simulatedTaxAfter === 0 ? 'var(--green)' : 'var(--text-primary)' }}>
            ₹{activeTotals.simulatedTaxAfter.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <div className="stat-change" style={{ color: 'var(--text-muted)' }}>
            From ₹{Number(summary.tax_liability_before_harvest || 0).toLocaleString('en-IN')} originally
          </div>
          <DollarSign className="stat-icon" size={48} style={{ color: 'var(--yellow)' }} />
        </div>
      </div>

      {/* Statutory Rules Accordion Banner (Budget 2024 Context) */}
      <div
        className="card"
        style={{
          padding: '16px 20px',
          marginBottom: '24px',
          background: 'var(--bg-secondary)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Info size={18} style={{ color: 'var(--accent)' }} />
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Active Indian Tax Framework (Budget 2024):</span>
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <div>
            <strong>STCG (Section 111A):</strong> <span style={{ color: '#60a5fa' }}>20%</span>
          </div>
          <div>
            <strong>LTCG (Section 112A):</strong> <span style={{ color: '#a78bfa' }}>12.5%</span> (Exemption ₹1.25L)
          </div>
          <div>
            <strong>Set-Off:</strong> STCL offsets both; LTCL offsets only LTCG
          </div>
        </div>
      </div>

      {/* Harvesting Opportunities Table & Smart Swaps */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Tax-Loss Harvesting Opportunities</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Select the positions you wish to sell before March 31. Live tax savings recompute automatically.
            </p>
          </div>

          {opportunities.length > 0 && (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleSelectAll(true)}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.78rem', padding: '4px 10px' }}
              >
                Select All
              </button>
              <button
                onClick={() => handleSelectAll(false)}
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '0.78rem', padding: '4px 10px' }}
              >
                Deselect All
              </button>
            </div>
          )}
        </div>

        {opportunities.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-secondary)' }}>
            <CheckCircle2 size={42} style={{ color: 'var(--green)', margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Zero Unrealized Losses Detected!
            </h4>
            <p style={{ fontSize: '0.85rem', maxWidth: '480px', margin: '8px auto 0' }}>
              All holdings in your portfolio are currently profitable or trading at cost. No tax-loss harvesting is required at this time.
            </p>
          </div>
        ) : (
          <div className="table-container" style={{ border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>Select</th>
                  <th>Stock / Asset</th>
                  <th>Classification</th>
                  <th>Quantity</th>
                  <th>Avg. Buy / Current</th>
                  <th>Unrealized Loss</th>
                  <th style={{ color: 'var(--green)' }}>Tax Saved (₹)</th>
                  <th>Smart Reinvestment Swap</th>
                </tr>
              </thead>
              <tbody>
                {opportunities.map((item) => {
                  const isSelected = selectedStocks[item.symbol] !== undefined ? selectedStocks[item.symbol] : true;
                  return (
                    <tr
                      key={item.symbol}
                      style={{
                        background: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.015)',
                        opacity: isSelected ? 1 : 0.6,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <td>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggle(item.symbol)}
                          style={{ cursor: 'pointer', width: '16px', height: '16px', accentColor: 'var(--green)' }}
                        />
                      </td>

                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{item.symbol}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.company_name}</div>
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            item.classification.includes('Short-Term') ? 'badge-blue' : 'badge-purple'
                          }`}
                          style={{ fontSize: '0.72rem' }}
                        >
                          {item.applicable_section}
                        </span>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          Held: {item.holding_days} days
                        </div>
                      </td>

                      <td style={{ fontWeight: 600 }}>{item.quantity}</td>

                      <td>
                        <div style={{ fontSize: '0.85rem' }}>₹{item.current_price.toLocaleString('en-IN')}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          Buy: ₹{item.avg_buy_price.toLocaleString('en-IN')}
                        </div>
                      </td>

                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--red)' }}>
                          -₹{item.unrealized_loss.toLocaleString('en-IN')}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--red)' }}>
                          {item.loss_pct}%
                        </div>
                      </td>

                      <td>
                        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--green)' }}>
                          +₹{item.estimated_tax_savings.toLocaleString('en-IN')}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          at {item.tax_rate_pct}% rate
                        </div>
                      </td>

                      <td>
                        <div
                          style={{
                            background: 'var(--bg-secondary)',
                            padding: '8px 12px',
                            borderRadius: '6px',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#60a5fa', fontSize: '0.8rem' }}>
                            <ArrowRightLeft size={13} />
                            {item.smart_swap.symbol}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px', maxWidth: '240px' }}>
                            {item.smart_swap.rationale}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3-Step Execution Checklist */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px' }}>
          3-Step Harvesting Protocol (How to Execute Legally)
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {(taxData?.action_checklist || []).map((step) => (
            <div
              key={step.step}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '16px 18px',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'var(--green)',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  marginBottom: '10px',
                }}
              >
                {step.step}
              </div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '4px' }}>{step.title}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Statutory Disclaimer */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '14px 18px',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          lineHeight: '1.6',
        }}
      >
        <strong>Legal & Statutory Notice: </strong>
        {taxData?.disclaimer}
      </div>
    </div>
  );
}
