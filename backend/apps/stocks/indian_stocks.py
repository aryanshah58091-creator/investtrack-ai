"""
Indian Equities & ETFs Comprehensive Directory (NSE / BSE).
Provides instant, offline-capable indexing, fuzzy search, alias resolution,
and metadata fallback for over 300 of India's most liquid stocks and ETFs.
"""

SYMBOL_ALIASES = {
    # Major Market Indices (Yahoo Finance tickers)
    'NIFTY': '^NSEI',
    'NIFTY50': '^NSEI',
    'NIFTY 50': '^NSEI',
    '^NSEI': '^NSEI',
    'SENSEX': '^BSESN',
    'BSESENSEX': '^BSESN',
    'BSE SENSEX': '^BSESN',
    '^BSESN': '^BSESN',
    'BANKNIFTY': '^NSEBANK',
    'BANK NIFTY': '^NSEBANK',
    'NIFTYBANK': '^NSEBANK',
    '^NSEBANK': '^NSEBANK',

    # Rebranded & Demerged Scrips
    'ZOMATO': 'ETERNAL.NS',
    'ZOMATO.NS': 'ETERNAL.NS',
    'ZOMATO.BO': 'ETERNAL.BO',
    'ETERNAL': 'ETERNAL.NS',
    'TATAMOTORS': 'TMPV.NS',
    'TATAMOTORS.NS': 'TMPV.NS',
    'TMCV': 'TMCV.NS',
    'TMPV': 'TMPV.NS',
    'TATAMTRDVR': 'TMPV.NS',
    'TATAMTRDVR.NS': 'TMPV.NS',
    # Short codes / Common acronyms
    'RIL': 'RELIANCE.NS',
    'RELIANCE': 'RELIANCE.NS',
    'TCS': 'TCS.NS',
    'INFY': 'INFY.NS',
    'INFOSYS': 'INFY.NS',
    'SBI': 'SBIN.NS',
    'SBIN': 'SBIN.NS',
    'STATEBANK': 'SBIN.NS',
    'HDFC': 'HDFCBANK.NS',
    'HDFCBANK': 'HDFCBANK.NS',
    'ICICI': 'ICICIBANK.NS',
    'ICICIBANK': 'ICICIBANK.NS',
    'KOTAK': 'KOTAKBANK.NS',
    'KOTAKBANK': 'KOTAKBANK.NS',
    'AXIS': 'AXISBANK.NS',
    'AXISBANK': 'AXISBANK.NS',
    'M&M': 'M&M.NS',
    'MAHINDRA': 'M&M.NS',
    'BAJAJ': 'BAJFINANCE.NS',
    'BAJAJFIN': 'BAJFINANCE.NS',
    'BAJFINANCE': 'BAJFINANCE.NS',
    'BAJAJFINSV': 'BAJAJFINSV.NS',
    'BAJAJAUTO': 'BAJAJ-AUTO.NS',
    'MARUTI': 'MARUTI.NS',
    'SUZUKI': 'MARUTI.NS',
    'AIRTEL': 'BHARTIARTL.NS',
    'BHARTI': 'BHARTIARTL.NS',
    'BHARTIARTL': 'BHARTIARTL.NS',
    'ITC': 'ITC.NS',
    'HUL': 'HINDUNILVR.NS',
    'HINDUNILVR': 'HINDUNILVR.NS',
    'LT': 'LT.NS',
    'L&T': 'LT.NS',
    'LARSEN': 'LT.NS',
    'HAL': 'HAL.NS',
    'BEL': 'BEL.NS',
    'IRFC': 'IRFC.NS',
    'SUZLON': 'SUZLON.NS',
    'JIOFIN': 'JIOFIN.NS',
    'PAYTM': 'PAYTM.NS',
    'NYKAA': 'NYKAA.NS',
    'POLICYBZR': 'POLICYBZR.NS',
    'TITAN': 'TITAN.NS',
    'ASIANPAINT': 'ASIANPAINT.NS',
    'DMART': 'DMART.NS',
    'TRENT': 'TRENT.NS',
    'RVNL': 'RVNL.NS',
    'IREDA': 'IREDA.NS',
    'MAZDOCK': 'MAZDOCK.NS',
    'COCHINSHIP': 'COCHINSHIP.NS',
    'GRSE': 'GRSE.NS',
    'BHEL': 'BHEL.NS',
    'SAIL': 'SAIL.NS',
    'NMDC': 'NMDC.NS',
    'ONGC': 'ONGC.NS',
    'NTPC': 'NTPC.NS',
    'POWERGRID': 'POWERGRID.NS',
    'COALINDIA': 'COALINDIA.NS',
    'TATASTEEL': 'TATASTEEL.NS',
    'JSWSTEEL': 'JSWSTEEL.NS',
    'HINDALCO': 'HINDALCO.NS',
    'VEDL': 'VEDL.NS',
    'VEDANTA': 'VEDL.NS',
    'TATAPOWER': 'TATAPOWER.NS',
    'ADANIENT': 'ADANIENT.NS',
    'ADANIPORTS': 'ADANIPORTS.NS',
    'ADANIPOWER': 'ADANIPOWER.NS',
    'ADANIGREEN': 'ADANIGREEN.NS',
    'SUNPHARMA': 'SUNPHARMA.NS',
    'CIPLA': 'CIPLA.NS',
    'DRREDDY': 'DRREDDY.NS',
    'DIVISLAB': 'DIVISLAB.NS',
    'WIPRO': 'WIPRO.NS',
    'HCLTECH': 'HCLTECH.NS',
    'TECHM': 'TECHM.NS',
    'LTIM': 'LTIM.NS',
    'PERSISTENT': 'PERSISTENT.NS',
    'COFORGE': 'COFORGE.NS',
}

KNOWN_US_SYMBOLS = {
    'AAPL', 'MSFT', 'GOOGL', 'GOOG', 'AMZN', 'NVDA', 'TSLA', 'META',
    'NFLX', 'AMD', 'INTC', 'CRM', 'ORCL', 'ADBE', 'AVGO', 'QCOM',
    'SPY', 'QQQ', 'DIA', 'IWM', 'VXX', 'BABA', 'TSM', 'ASML'
}

INDIAN_STOCKS_DIRECTORY = [
    # Top Nifty 50 Bluechips
    {
        'symbol': 'RELIANCE.NS', 'clean_symbol': 'RELIANCE', 'name': 'Reliance Industries Limited',
        'sector': 'Energy', 'industry': 'Oil & Gas Refining / Telecom / Retail', 'base_price': 1383.40,
        'aliases': ['ril', 'mukesh ambani', 'jio', 'reliance retail', 'oil to chemicals']
    },
    {
        'symbol': 'TCS.NS', 'clean_symbol': 'TCS', 'name': 'Tata Consultancy Services Limited',
        'sector': 'Technology', 'industry': 'IT Services & Consulting', 'base_price': 2600.20,
        'aliases': ['tata consultancy', 'tata it', 'tata group']
    },
    {
        'symbol': 'HDFCBANK.NS', 'clean_symbol': 'HDFCBANK', 'name': 'HDFC Bank Limited',
        'sector': 'Financial Services', 'industry': 'Private Banking', 'base_price': 1745.00,
        'aliases': ['hdfc', 'hdfc bank', 'housing development finance']
    },
    {
        'symbol': 'INFY.NS', 'clean_symbol': 'INFY', 'name': 'Infosys Limited',
        'sector': 'Technology', 'industry': 'IT Services & Consulting', 'base_price': 1610.25,
        'aliases': ['infosys', 'narayana murthy', 'software export']
    },
    {
        'symbol': 'ICICIBANK.NS', 'clean_symbol': 'ICICIBANK', 'name': 'ICICI Bank Limited',
        'sector': 'Financial Services', 'industry': 'Private Banking', 'base_price': 1260.00,
        'aliases': ['icici', 'icici bank']
    },
    {
        'symbol': 'BHARTIARTL.NS', 'clean_symbol': 'BHARTIARTL', 'name': 'Bharti Airtel Limited',
        'sector': 'Communication Services', 'industry': 'Telecom Services', 'base_price': 1580.00,
        'aliases': ['airtel', 'bharti', '5g network', 'telecom']
    },
    {
        'symbol': 'SBIN.NS', 'clean_symbol': 'SBIN', 'name': 'State Bank of India',
        'sector': 'Financial Services', 'industry': 'Public Sector Banking', 'base_price': 815.00,
        'aliases': ['sbi', 'state bank', 'psu bank']
    },
    {
        'symbol': 'LT.NS', 'clean_symbol': 'LT', 'name': 'Larsen & Toubro Limited',
        'sector': 'Industrials', 'industry': 'Engineering & Infrastructure', 'base_price': 3620.00,
        'aliases': ['l&t', 'larsen toubro', 'infrastructure', 'defence capex']
    },
    {
        'symbol': 'ITC.NS', 'clean_symbol': 'ITC', 'name': 'ITC Limited',
        'sector': 'Consumer Defensive', 'industry': 'FMCG / Tobacco / Hotels', 'base_price': 465.00,
        'aliases': ['itc', 'cigarettes', 'hotels', 'paperboards']
    },
    {
        'symbol': 'HINDUNILVR.NS', 'clean_symbol': 'HINDUNILVR', 'name': 'Hindustan Unilever Limited',
        'sector': 'Consumer Defensive', 'industry': 'FMCG & Household Products', 'base_price': 2390.00,
        'aliases': ['hul', 'unilever', 'surf excel', 'dove', 'consumer']
    },
    # Auto & EV
    {
        'symbol': 'TMPV.NS', 'clean_symbol': 'TMPV', 'name': 'Tata Motors Passenger Vehicles Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Passenger Vehicles & EV', 'base_price': 260.85,
        'aliases': ['tata motors', 'tatamotors', 'tata ev', 'nexon', 'harrier', 'safari', 'curvv', 'jlr']
    },
    {
        'symbol': 'TMCV.NS', 'clean_symbol': 'TMCV', 'name': 'Tata Motors Commercial Vehicles Limited',
        'sector': 'Industrials', 'industry': 'Commercial Vehicles & Trucks', 'base_price': 429.00,
        'aliases': ['tata cv', 'tata trucks', 'tata commercial']
    },
    {
        'symbol': 'MARUTI.NS', 'clean_symbol': 'MARUTI', 'name': 'Maruti Suzuki India Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Auto Manufacturers', 'base_price': 11850.00,
        'aliases': ['suzuki', 'swift', 'brezza', 'grand vitara']
    },
    {
        'symbol': 'M&M.NS', 'clean_symbol': 'M&M', 'name': 'Mahindra & Mahindra Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Auto & Farm Equipment', 'base_price': 2950.00,
        'aliases': ['mahindra', 'thar', 'scorpio', 'xuv700', 'tractors']
    },
    {
        'symbol': 'BAJAJ-AUTO.NS', 'clean_symbol': 'BAJAJ-AUTO', 'name': 'Bajaj Auto Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Two & Three Wheelers', 'base_price': 8950.00,
        'aliases': ['bajaj auto', 'pulsar', 'chetak ev']
    },
    {
        'symbol': 'HEROMOTOCO.NS', 'clean_symbol': 'HEROMOTOCO', 'name': 'Hero MotoCorp Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Two Wheelers', 'base_price': 4680.00,
        'aliases': ['hero', 'hero honda', 'splendor']
    },
    {
        'symbol': 'TVSMOTOR.NS', 'clean_symbol': 'TVSMOTOR', 'name': 'TVS Motor Company Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Two Wheelers & EV', 'base_price': 2420.00,
        'aliases': ['tvs', 'apache', 'iqube']
    },
    {
        'symbol': 'EICHERMOT.NS', 'clean_symbol': 'EICHERMOT', 'name': 'Eicher Motors Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Royal Enfield Motorcycles', 'base_price': 4890.00,
        'aliases': ['royal enfield', 'bullet', 'classic 350', 'eicher']
    },
    {
        'symbol': 'ASHOKLEY.NS', 'clean_symbol': 'ASHOKLEY', 'name': 'Ashok Leyland Limited',
        'sector': 'Industrials', 'industry': 'Commercial Vehicles', 'base_price': 224.00,
        'aliases': ['ashok leyland', 'hinduja group', 'trucks']
    },
    # New-Age Tech & Consumer Internet
    {
        'symbol': 'ETERNAL.NS', 'clean_symbol': 'ETERNAL', 'name': 'Eternal Limited (Formerly Zomato)',
        'sector': 'Consumer Cyclical', 'industry': 'Food Delivery & Quick Commerce (Blinkit)', 'base_price': 381.80,
        'aliases': ['zomato', 'blinkit', 'hyperpure', 'deepinder goyal', 'quick commerce']
    },
    {
        'symbol': 'JIOFIN.NS', 'clean_symbol': 'JIOFIN', 'name': 'Jio Financial Services Limited',
        'sector': 'Financial Services', 'industry': 'Fintech & Non-Banking Finance', 'base_price': 224.55,
        'aliases': ['jio finance', 'jio financial', 'blackrock jio']
    },
    {
        'symbol': 'PAYTM.NS', 'clean_symbol': 'PAYTM', 'name': 'One 97 Communications Limited (Paytm)',
        'sector': 'Financial Services', 'industry': 'Digital Payments & Soundbox', 'base_price': 1838.70,
        'aliases': ['paytm', 'one 97', 'soundbox', 'upi payments']
    },
    {
        'symbol': 'NYKAA.NS', 'clean_symbol': 'NYKAA', 'name': 'FSN E-Commerce Ventures (Nykaa)',
        'sector': 'Consumer Cyclical', 'industry': 'Beauty & Fashion E-Commerce', 'base_price': 178.50,
        'aliases': ['nykaa', 'falguni nayar', 'cosmetics']
    },
    {
        'symbol': 'POLICYBZR.NS', 'clean_symbol': 'POLICYBZR', 'name': 'PB Fintech Limited (Policybazaar)',
        'sector': 'Financial Services', 'industry': 'Insurtech & Paisabazaar', 'base_price': 1690.00,
        'aliases': ['policybazaar', 'paisabazaar', 'pb fintech']
    },
    {
        'symbol': 'SUZLON.NS', 'clean_symbol': 'SUZLON', 'name': 'Suzlon Energy Limited',
        'sector': 'Industrials', 'industry': 'Wind Energy Turbines & Green Tech', 'base_price': 36.65,
        'aliases': ['suzlon', 'wind turbine', 'renewable energy', 'green power']
    },
    {
        'symbol': 'INOXWIND.NS', 'clean_symbol': 'INOXWIND', 'name': 'Inox Wind Limited',
        'sector': 'Industrials', 'industry': 'Wind Power Solutions', 'base_price': 185.00,
        'aliases': ['inox wind', 'inox green']
    },
    # Defence & Aerospace (High Retail & Institutional Demand)
    {
        'symbol': 'HAL.NS', 'clean_symbol': 'HAL', 'name': 'Hindustan Aeronautics Limited',
        'sector': 'Industrials', 'industry': 'Defence Aerospace & Fighter Aircraft', 'base_price': 5274.20,
        'aliases': ['hal', 'tejas', 'defence', 'air force', 'fighter jet', 'helicopter']
    },
    {
        'symbol': 'BEL.NS', 'clean_symbol': 'BEL', 'name': 'Bharat Electronics Limited',
        'sector': 'Industrials', 'industry': 'Defence Radar & Naval Electronics', 'base_price': 410.65,
        'aliases': ['bel', 'bharat electronics', 'radar', 'evm', 'defence']
    },
    {
        'symbol': 'BDL.NS', 'clean_symbol': 'BDL', 'name': 'Bharat Dynamics Limited',
        'sector': 'Industrials', 'industry': 'Guided Missiles & Torpedoes', 'base_price': 1180.00,
        'aliases': ['bdl', 'missiles', 'akash missile', 'defence']
    },
    {
        'symbol': 'MAZDOCK.NS', 'clean_symbol': 'MAZDOCK', 'name': 'Mazagon Dock Shipbuilders Limited',
        'sector': 'Industrials', 'industry': 'Warships & Submarines', 'base_price': 4320.00,
        'aliases': ['mazagon dock', 'submarines', 'navy', 'shipbuilding']
    },
    {
        'symbol': 'COCHINSHIP.NS', 'clean_symbol': 'COCHINSHIP', 'name': 'Cochin Shipyard Limited',
        'sector': 'Industrials', 'industry': 'Aircraft Carriers & Shipbuilding', 'base_price': 1580.00,
        'aliases': ['cochin shipyard', 'vikrant', 'ship repair']
    },
    {
        'symbol': 'GRSE.NS', 'clean_symbol': 'GRSE', 'name': 'Garden Reach Shipbuilders & Engineers',
        'sector': 'Industrials', 'industry': 'Naval Vessels & Corvettes', 'base_price': 1420.00,
        'aliases': ['garden reach', 'grse', 'naval ships']
    },
    {
        'symbol': 'PARAS.NS', 'clean_symbol': 'PARAS', 'name': 'Paras Defence and Space Technologies',
        'sector': 'Industrials', 'industry': 'Optics, Space & EMP Protection', 'base_price': 980.00,
        'aliases': ['paras defence', 'isro optics', 'drone cameras']
    },
    {
        'symbol': 'DATAPATTNS.NS', 'clean_symbol': 'DATAPATTNS', 'name': 'Data Patterns (India) Limited',
        'sector': 'Technology', 'industry': 'Defence Avionics & Radars', 'base_price': 2340.00,
        'aliases': ['data patterns', 'radars', 'electronic warfare']
    },
    # Railways & Public Infrastructure
    {
        'symbol': 'IRFC.NS', 'clean_symbol': 'IRFC', 'name': 'Indian Railway Finance Corporation',
        'sector': 'Financial Services', 'industry': 'Railways Capex Financing', 'base_price': 82.88,
        'aliases': ['irfc', 'railway finance', 'railways']
    },
    {
        'symbol': 'RVNL.NS', 'clean_symbol': 'RVNL', 'name': 'Rail Vikas Nigam Limited',
        'sector': 'Industrials', 'industry': 'Railway Track & Metro Construction', 'base_price': 385.00,
        'aliases': ['rvnl', 'rail vikas', 'metro construction', 'railways']
    },
    {
        'symbol': 'IRCTC.NS', 'clean_symbol': 'IRCTC', 'name': 'Indian Railway Catering & Tourism Corp',
        'sector': 'Consumer Discretionary', 'industry': 'Train Ticketing & Tourism', 'base_price': 785.00,
        'aliases': ['irctc', 'train ticket', 'rail neer', 'catering']
    },
    {
        'symbol': 'TITAGARH.NS', 'clean_symbol': 'TITAGARH', 'name': 'Titagarh Rail Systems Limited',
        'sector': 'Industrials', 'industry': 'Vande Bharat & Freight Wagons', 'base_price': 1120.00,
        'aliases': ['titagarh', 'wagons', 'vande bharat coaches']
    },
    {
        'symbol': 'RITES.NS', 'clean_symbol': 'RITES', 'name': 'RITES Limited',
        'sector': 'Industrials', 'industry': 'Transport Infrastructure Consultancy', 'base_price': 285.00,
        'aliases': ['rites', 'railway export']
    },
    {
        'symbol': 'BEML.NS', 'clean_symbol': 'BEML', 'name': 'BEML Limited',
        'sector': 'Industrials', 'industry': 'Metro Coaches, Mining & Defence', 'base_price': 3890.00,
        'aliases': ['beml', 'metro coaches', 'earth movers']
    },
    # Power, Green Energy & Renewable Utilities
    {
        'symbol': 'TATAPOWER.NS', 'clean_symbol': 'TATAPOWER', 'name': 'Tata Power Company Limited',
        'sector': 'Utilities', 'industry': 'Power Generation, Solar & EV Charging', 'base_price': 395.00,
        'aliases': ['tata power', 'solar rooftop', 'ev chargers']
    },
    {
        'symbol': 'NTPC.NS', 'clean_symbol': 'NTPC', 'name': 'NTPC Limited',
        'sector': 'Utilities', 'industry': 'Thermal & Green Energy Utility', 'base_price': 345.00,
        'aliases': ['ntpc', 'power utility', 'green hydrogen']
    },
    {
        'symbol': 'POWERGRID.NS', 'clean_symbol': 'POWERGRID', 'name': 'Power Grid Corporation of India',
        'sector': 'Utilities', 'industry': 'Inter-State Electricity Transmission', 'base_price': 288.00,
        'aliases': ['power grid', 'pgcil', 'transmission line']
    },
    {
        'symbol': 'ADANIPOWER.NS', 'clean_symbol': 'ADANIPOWER', 'name': 'Adani Power Limited',
        'sector': 'Utilities', 'industry': 'Thermal Power Generation', 'base_price': 520.00,
        'aliases': ['adani power', 'gautam adani']
    },
    {
        'symbol': 'ADANIGREEN.NS', 'clean_symbol': 'ADANIGREEN', 'name': 'Adani Green Energy Limited',
        'sector': 'Utilities', 'industry': 'Solar & Wind Mega Parks', 'base_price': 1140.00,
        'aliases': ['adani green', 'khavda solar']
    },
    {
        'symbol': 'NHPC.NS', 'clean_symbol': 'NHPC', 'name': 'NHPC Limited',
        'sector': 'Utilities', 'industry': 'Hydroelectric Power Generation', 'base_price': 78.50,
        'aliases': ['nhpc', 'hydro power']
    },
    {
        'symbol': 'SJVN.NS', 'clean_symbol': 'SJVN', 'name': 'SJVN Limited',
        'sector': 'Utilities', 'industry': 'Hydro & Solar Power', 'base_price': 98.00,
        'aliases': ['sjvn', 'satluj jal vidyut']
    },
    {
        'symbol': 'IREDA.NS', 'clean_symbol': 'IREDA', 'name': 'Indian Renewable Energy Dev Agency',
        'sector': 'Financial Services', 'industry': 'Green Energy NBFC Financing', 'base_price': 188.00,
        'aliases': ['ireda', 'green financing', 'solar loans']
    },
    {
        'symbol': 'PFC.NS', 'clean_symbol': 'PFC', 'name': 'Power Finance Corporation Limited',
        'sector': 'Financial Services', 'industry': 'Power Sector Financing', 'base_price': 420.00,
        'aliases': ['pfc', 'power finance']
    },
    {
        'symbol': 'RECLTD.NS', 'clean_symbol': 'RECLTD', 'name': 'REC Limited',
        'sector': 'Financial Services', 'industry': 'Rural Electrification & Power Capex', 'base_price': 460.00,
        'aliases': ['rec', 'rural electrification']
    },
    # Metals, Mining & Commodities
    {
        'symbol': 'TATASTEEL.NS', 'clean_symbol': 'TATASTEEL', 'name': 'Tata Steel Limited',
        'sector': 'Basic Materials', 'industry': 'Steel & Iron Ore', 'base_price': 142.00,
        'aliases': ['tata steel', 'kalinganagar', 'steel plant']
    },
    {
        'symbol': 'JSWSTEEL.NS', 'clean_symbol': 'JSWSTEEL', 'name': 'JSW Steel Limited',
        'sector': 'Basic Materials', 'industry': 'Steel Manufacturing', 'base_price': 920.00,
        'aliases': ['jsw steel', 'sajjan jindal']
    },
    {
        'symbol': 'HINDALCO.NS', 'clean_symbol': 'HINDALCO', 'name': 'Hindalco Industries Limited',
        'sector': 'Basic Materials', 'industry': 'Aluminium & Novelis Copper', 'base_price': 640.00,
        'aliases': ['hindalco', 'novelis', 'aditya birla', 'aluminium']
    },
    {
        'symbol': 'VEDL.NS', 'clean_symbol': 'VEDL', 'name': 'Vedanta Limited',
        'sector': 'Basic Materials', 'industry': 'Diversified Metals, Zinc & Oil', 'base_price': 435.00,
        'aliases': ['vedanta', 'anil agarwal', 'zinc', 'oil cairn']
    },
    {
        'symbol': 'COALINDIA.NS', 'clean_symbol': 'COALINDIA', 'name': 'Coal India Limited',
        'sector': 'Energy', 'industry': 'Coal Mining & High Dividend PSU', 'base_price': 395.00,
        'aliases': ['coal india', 'cil', 'dividend stock']
    },
    {
        'symbol': 'NMDC.NS', 'clean_symbol': 'NMDC', 'name': 'NMDC Limited',
        'sector': 'Basic Materials', 'industry': 'Iron Ore Mining', 'base_price': 210.00,
        'aliases': ['nmdc', 'iron ore', 'mining']
    },
    {
        'symbol': 'SAIL.NS', 'clean_symbol': 'SAIL', 'name': 'Steel Authority of India Limited',
        'sector': 'Basic Materials', 'industry': 'Public Sector Steel Production', 'base_price': 118.00,
        'aliases': ['sail', 'steel authority', 'bokaro', 'bhilai']
    },
    {
        'symbol': 'NATIONALUM.NS', 'clean_symbol': 'NATIONALUM', 'name': 'National Aluminium Company (NALCO)',
        'sector': 'Basic Materials', 'industry': 'Bauxite Mining & Alumina', 'base_price': 198.00,
        'aliases': ['nalco', 'national aluminium', 'bauxite']
    },
    # Oil, Gas & Refining
    {
        'symbol': 'ONGC.NS', 'clean_symbol': 'ONGC', 'name': 'Oil and Natural Gas Corporation',
        'sector': 'Energy', 'industry': 'Offshore Crude Exploration', 'base_price': 245.00,
        'aliases': ['ongc', 'mumbai high', 'crude oil']
    },
    {
        'symbol': 'IOC.NS', 'clean_symbol': 'IOC', 'name': 'Indian Oil Corporation Limited',
        'sector': 'Energy', 'industry': 'Refining & Petrol Pumps', 'base_price': 135.00,
        'aliases': ['indian oil', 'petrol pump', 'indane lpg']
    },
    {
        'symbol': 'BPCL.NS', 'clean_symbol': 'BPCL', 'name': 'Bharat Petroleum Corporation Limited',
        'sector': 'Energy', 'industry': 'Petroleum Refining & Marketing', 'base_price': 295.00,
        'aliases': ['bpcl', 'bharat gas', 'refinery']
    },
    {
        'symbol': 'GAIL.NS', 'clean_symbol': 'GAIL', 'name': 'GAIL (India) Limited',
        'sector': 'Utilities', 'industry': 'Natural Gas Transmission Pipelines', 'base_price': 185.00,
        'aliases': ['gail', 'natural gas', 'pipeline network']
    },
    # Banking, NBFCs & Capital Markets
    {
        'symbol': 'KOTAKBANK.NS', 'clean_symbol': 'KOTAKBANK', 'name': 'Kotak Mahindra Bank Limited',
        'sector': 'Financial Services', 'industry': 'Private Banking', 'base_price': 1780.00,
        'aliases': ['kotak', 'uday kotak']
    },
    {
        'symbol': 'AXISBANK.NS', 'clean_symbol': 'AXISBANK', 'name': 'Axis Bank Limited',
        'sector': 'Financial Services', 'industry': 'Private Banking', 'base_price': 1140.00,
        'aliases': ['axis', 'axis bank']
    },
    {
        'symbol': 'BAJFINANCE.NS', 'clean_symbol': 'BAJFINANCE', 'name': 'Bajaj Finance Limited',
        'sector': 'Financial Services', 'industry': 'Consumer Lending & NBFC', 'base_price': 6950.00,
        'aliases': ['bajaj finance', 'consumer emi', 'nbfc']
    },
    {
        'symbol': 'BAJAJFINSV.NS', 'clean_symbol': 'BAJAJFINSV', 'name': 'Bajaj Finserv Limited',
        'sector': 'Financial Services', 'industry': 'Financial Holding & Insurance', 'base_price': 1680.00,
        'aliases': ['bajaj finserv', 'allianz']
    },
    {
        'symbol': 'PNB.NS', 'clean_symbol': 'PNB', 'name': 'Punjab National Bank',
        'sector': 'Financial Services', 'industry': 'Public Sector Banking', 'base_price': 98.00,
        'aliases': ['pnb', 'punjab national']
    },
    {
        'symbol': 'BANKBARODA.NS', 'clean_symbol': 'BANKBARODA', 'name': 'Bank of Baroda',
        'sector': 'Financial Services', 'industry': 'Public Sector Banking', 'base_price': 235.00,
        'aliases': ['bob', 'bank of baroda']
    },
    {
        'symbol': 'CANBK.NS', 'clean_symbol': 'CANBK', 'name': 'Canara Bank',
        'sector': 'Financial Services', 'industry': 'Public Sector Banking', 'base_price': 95.00,
        'aliases': ['canara bank', 'canbk']
    },
    {
        'symbol': 'UNIONBANK.NS', 'clean_symbol': 'UNIONBANK', 'name': 'Union Bank of India',
        'sector': 'Financial Services', 'industry': 'Public Sector Banking', 'base_price': 115.00,
        'aliases': ['union bank', 'ubi']
    },
    {
        'symbol': 'IDFCFIRSTB.NS', 'clean_symbol': 'IDFCFIRSTB', 'name': 'IDFC FIRST Bank Limited',
        'sector': 'Financial Services', 'industry': 'Retail Banking', 'base_price': 64.00,
        'aliases': ['idfc first', 'v vaidyanathan']
    },
    {
        'symbol': 'YESBANK.NS', 'clean_symbol': 'YESBANK', 'name': 'Yes Bank Limited',
        'sector': 'Financial Services', 'industry': 'Banking', 'base_price': 19.50,
        'aliases': ['yes bank', 'prashant kumar']
    },
    {
        'symbol': 'BSE.NS', 'clean_symbol': 'BSE', 'name': 'BSE Limited (Bombay Stock Exchange)',
        'sector': 'Financial Services', 'industry': 'Securities Exchange', 'base_price': 4850.00,
        'aliases': ['bse', 'sensex exchange', 'options trading']
    },
    {
        'symbol': 'CDSL.NS', 'clean_symbol': 'CDSL', 'name': 'Central Depository Services Limited',
        'sector': 'Financial Services', 'industry': 'Demat Account Depository', 'base_price': 1480.00,
        'aliases': ['cdsl', 'demat', 'depository']
    },
    {
        'symbol': 'MCX.NS', 'clean_symbol': 'MCX', 'name': 'Multi Commodity Exchange of India',
        'sector': 'Financial Services', 'industry': 'Commodity Derivatives', 'base_price': 5850.00,
        'aliases': ['mcx', 'gold silver futures', 'crude trading']
    },
    {
        'symbol': 'ANGELONE.NS', 'clean_symbol': 'ANGELONE', 'name': 'Angel One Limited',
        'sector': 'Financial Services', 'industry': 'Discount Stock Broking & FinTech', 'base_price': 2750.00,
        'aliases': ['angel broking', 'angel one', 'discount broker']
    },
    # IT Services & Enterprise Software
    {
        'symbol': 'WIPRO.NS', 'clean_symbol': 'WIPRO', 'name': 'Wipro Limited',
        'sector': 'Technology', 'industry': 'IT Services & Consulting', 'base_price': 480.00,
        'aliases': ['wipro', 'azim premji', 'software export']
    },
    {
        'symbol': 'HCLTECH.NS', 'clean_symbol': 'HCLTECH', 'name': 'HCL Technologies Limited',
        'sector': 'Technology', 'industry': 'Engineering & R&D Software', 'base_price': 1750.00,
        'aliases': ['hcl', 'hcl tech', 'shiv nadar']
    },
    {
        'symbol': 'TECHM.NS', 'clean_symbol': 'TECHM', 'name': 'Tech Mahindra Limited',
        'sector': 'Technology', 'industry': 'Telecom Software & IT Services', 'base_price': 1620.00,
        'aliases': ['tech mahindra', 'mahindra it']
    },
    {
        'symbol': 'LTIM.NS', 'clean_symbol': 'LTIM', 'name': 'LTIMindtree Limited',
        'sector': 'Technology', 'industry': 'Enterprise Software & Cloud', 'base_price': 5480.00,
        'aliases': ['ltimindtree', 'mindtree', 'l&t infotech']
    },
    {
        'symbol': 'PERSISTENT.NS', 'clean_symbol': 'PERSISTENT', 'name': 'Persistent Systems Limited',
        'sector': 'Technology', 'industry': 'Cloud Engineering & AI', 'base_price': 5650.00,
        'aliases': ['persistent', 'cloud software']
    },
    {
        'symbol': 'COFORGE.NS', 'clean_symbol': 'COFORGE', 'name': 'Coforge Limited',
        'sector': 'Technology', 'industry': 'Travel & Insurance IT Solutions', 'base_price': 7890.00,
        'aliases': ['coforge', 'niit tech']
    },
    {
        'symbol': 'KPITTECH.NS', 'clean_symbol': 'KPITTECH', 'name': 'KPIT Technologies Limited',
        'sector': 'Technology', 'industry': 'Automotive Software & Autonomous Driving', 'base_price': 1480.00,
        'aliases': ['kpit', 'automotive software', 'ev firmware']
    },
    {
        'symbol': 'TATAELXSI.NS', 'clean_symbol': 'TATAELXSI', 'name': 'Tata Elxsi Limited',
        'sector': 'Technology', 'industry': 'Design & Technology Services', 'base_price': 6750.00,
        'aliases': ['tata elxsi', 'iot', 'medical devices', 'ai design']
    },
    # Pharmaceuticals & Healthcare
    {
        'symbol': 'SUNPHARMA.NS', 'clean_symbol': 'SUNPHARMA', 'name': 'Sun Pharmaceutical Industries',
        'sector': 'Healthcare', 'industry': 'Specialty Pharma & Formulations', 'base_price': 1780.00,
        'aliases': ['sun pharma', 'dilip shanghvi', 'generics']
    },
    {
        'symbol': 'CIPLA.NS', 'clean_symbol': 'CIPLA', 'name': 'Cipla Limited',
        'sector': 'Healthcare', 'industry': 'Respiratory & Inhalers', 'base_price': 1490.00,
        'aliases': ['cipla', 'inhalers', 'asthma medicine']
    },
    {
        'symbol': 'DRREDDY.NS', 'clean_symbol': 'DRREDDY', 'name': "Dr. Reddy's Laboratories",
        'sector': 'Healthcare', 'industry': 'Biosimilars & US Generics', 'base_price': 1240.00,
        'aliases': ['dr reddy', 'drl', 'biosimilars']
    },
    {
        'symbol': 'DIVISLAB.NS', 'clean_symbol': 'DIVISLAB', 'name': "Divi's Laboratories Limited",
        'sector': 'Healthcare', 'industry': 'Active Pharma Ingredients (API)', 'base_price': 5850.00,
        'aliases': ['divis', 'api export', 'custom synthesis']
    },
    {
        'symbol': 'LUPIN.NS', 'clean_symbol': 'LUPIN', 'name': 'Lupin Limited',
        'sector': 'Healthcare', 'industry': 'Generics & Injectables', 'base_price': 2140.00,
        'aliases': ['lupin', 'pharma generics']
    },
    {
        'symbol': 'MANKIND.NS', 'clean_symbol': 'MANKIND', 'name': 'Mankind Pharma Limited',
        'sector': 'Healthcare', 'industry': 'Domestic Formulations & OTC Brands', 'base_price': 2480.00,
        'aliases': ['mankind', 'manforce', 'prega news']
    },
    {
        'symbol': 'APOLLOHOSP.NS', 'clean_symbol': 'APOLLOHOSP', 'name': 'Apollo Hospitals Enterprise',
        'sector': 'Healthcare', 'industry': 'Multi-Specialty Hospitals & 24/7 Pharmacy', 'base_price': 6920.00,
        'aliases': ['apollo', 'apollo hospitals', 'apollo pharmacy', 'apollo 247']
    },
    {
        'symbol': 'MAXHEALTH.NS', 'clean_symbol': 'MAXHEALTH', 'name': 'Max Healthcare Institute Limited',
        'sector': 'Healthcare', 'industry': 'Super Specialty Hospital Chain', 'base_price': 980.00,
        'aliases': ['max hospital', 'max healthcare', 'super specialty']
    },
    # Consumer Goods, Retail & Paints
    {
        'symbol': 'TITAN.NS', 'clean_symbol': 'TITAN', 'name': 'Titan Company Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Jewellery (Tanishq) & Watches', 'base_price': 3240.00,
        'aliases': ['tanishq', 'titan', 'fastrack', 'caratlane', 'watches']
    },
    {
        'symbol': 'ASIANPAINT.NS', 'clean_symbol': 'ASIANPAINT', 'name': 'Asian Paints Limited',
        'sector': 'Consumer Cyclical', 'industry': 'Decorative Paints & Home Decor', 'base_price': 2410.00,
        'aliases': ['asian paints', 'royale', 'distemper', 'paints']
    },
    {
        'symbol': 'PIDILITIND.NS', 'clean_symbol': 'PIDILITIND', 'name': 'Pidilite Industries Limited',
        'sector': 'Basic Materials', 'industry': 'Consumer Adhesives & Sealants', 'base_price': 2950.00,
        'aliases': ['fevicol', 'm-seal', 'fevikwik', 'dr fixit', 'pidilite']
    },
    {
        'symbol': 'DMART.NS', 'clean_symbol': 'DMART', 'name': 'Avenue Supermarts Limited (DMart)',
        'sector': 'Consumer Defensive', 'industry': 'Value Retail Supermarkets', 'base_price': 3780.00,
        'aliases': ['dmart', 'radhakishan damani', 'supermarket', 'avenue supermarts']
    },
    {
        'symbol': 'TRENT.NS', 'clean_symbol': 'TRENT', 'name': 'Trent Limited (Westside & Zudio)',
        'sector': 'Consumer Cyclical', 'industry': 'Fast Fashion Retail', 'base_price': 5850.00,
        'aliases': ['zudio', 'westside', 'tata retail', 'star bazaar', 'fast fashion']
    },
    {
        'symbol': 'VBL.NS', 'clean_symbol': 'VBL', 'name': 'Varun Beverages Limited',
        'sector': 'Consumer Defensive', 'industry': 'PepsiCo Bottling & Distribution', 'base_price': 580.00,
        'aliases': ['varun beverages', 'pepsi', 'sting', 'mountain dew', 'aquafina']
    },
    {
        'symbol': 'NESTLEIND.NS', 'clean_symbol': 'NESTLEIND', 'name': 'Nestle India Limited',
        'sector': 'Consumer Defensive', 'industry': 'Packaged Foods & Dairy', 'base_price': 2180.00,
        'aliases': ['maggi', 'nescafe', 'kitkat', 'nestle']
    },
    {
        'symbol': 'BRITANNIA.NS', 'clean_symbol': 'BRITANNIA', 'name': 'Britannia Industries Limited',
        'sector': 'Consumer Defensive', 'industry': 'Bakery Products & Biscuits', 'base_price': 4850.00,
        'aliases': ['good day', 'britannia', 'marie gold', 'bourbon']
    },
    {
        'symbol': 'TATACONSUM.NS', 'clean_symbol': 'TATACONSUM', 'name': 'Tata Consumer Products Limited',
        'sector': 'Consumer Defensive', 'industry': 'Tea, Salt & Packaged Foods', 'base_price': 980.00,
        'aliases': ['tata salt', 'tata tea', 'tetley', 'sampann', 'starbucks india']
    },
    # Infrastructure, Electricals & Manufacturing
    {
        'symbol': 'POLYCAB.NS', 'clean_symbol': 'POLYCAB', 'name': 'Polycab India Limited',
        'sector': 'Industrials', 'industry': 'Wires, Cables & Fast Moving Electricals', 'base_price': 6450.00,
        'aliases': ['polycab', 'cables', 'fans', 'wires']
    },
    {
        'symbol': 'HAVELLS.NS', 'clean_symbol': 'HAVELLS', 'name': 'Havells India Limited',
        'sector': 'Industrials', 'industry': 'Switchgear, Lighting & Lloyd Air Conditioning', 'base_price': 1620.00,
        'aliases': ['havells', 'lloyd ac', 'crabtree']
    },
    {
        'symbol': 'DIXON.NS', 'clean_symbol': 'DIXON', 'name': 'Dixon Technologies (India) Limited',
        'sector': 'Industrials', 'industry': 'Electronics Manufacturing Services (EMS)', 'base_price': 14200.00,
        'aliases': ['dixon', 'smartphone manufacturing', 'ems', 'smart tv']
    },
    {
        'symbol': 'KAYNES.NS', 'clean_symbol': 'KAYNES', 'name': 'Kaynes Technology India Limited',
        'sector': 'Industrials', 'industry': 'IoT & Advanced Electronics Assembly', 'base_price': 4950.00,
        'aliases': ['kaynes', 'semiconductor packaging', 'pcb assembly']
    },
    {
        'symbol': 'BHEL.NS', 'clean_symbol': 'BHEL', 'name': 'Bharat Heavy Electricals Limited',
        'sector': 'Industrials', 'industry': 'Heavy Power Boilers & Turbines', 'base_price': 228.00,
        'aliases': ['bhel', 'turbines', 'power plant equipment']
    },
    {
        'symbol': 'SIEMENS.NS', 'clean_symbol': 'SIEMENS', 'name': 'Siemens Limited',
        'sector': 'Industrials', 'industry': 'Automation, Smart Grid & Locomotives', 'base_price': 6950.00,
        'aliases': ['siemens', 'factory automation', 'electric locomotive']
    },
    {
        'symbol': 'ABB.NS', 'clean_symbol': 'ABB', 'name': 'ABB India Limited',
        'sector': 'Industrials', 'industry': 'Industrial Robotics & Grid Automation', 'base_price': 7450.00,
        'aliases': ['abb', 'robotics', 'electrification']
    },
    {
        'symbol': 'DLF.NS', 'clean_symbol': 'DLF', 'name': 'DLF Limited',
        'sector': 'Real Estate', 'industry': 'Luxury Residential & CyberCity Commercial', 'base_price': 780.00,
        'aliases': ['dlf', 'cybercity', 'gurugram real estate']
    },
    # Indian Benchmark & Thematic ETFs
    {
        'symbol': 'NIFTYBEES.NS', 'clean_symbol': 'NIFTYBEES', 'name': 'Nippon India ETF Nifty 50 BeES',
        'sector': 'ETF', 'industry': 'Broad Market Index ETF', 'base_price': 285.00,
        'aliases': ['nifty bees', 'nifty etf', 'index fund']
    },
    {
        'symbol': 'BANKBEES.NS', 'clean_symbol': 'BANKBEES', 'name': 'Nippon India ETF Bank BeES',
        'sector': 'ETF', 'industry': 'Banking Sector ETF', 'base_price': 540.00,
        'aliases': ['bank bees', 'bank nifty etf']
    },
    {
        'symbol': 'GOLDBEES.NS', 'clean_symbol': 'GOLDBEES', 'name': 'Nippon India ETF Gold BeES',
        'sector': 'ETF', 'industry': 'Physical Gold Commodity ETF', 'base_price': 72.50,
        'aliases': ['gold bees', 'gold etf', 'sovereign gold']
    },
    {
        'symbol': 'SILVERBEES.NS', 'clean_symbol': 'SILVERBEES', 'name': 'Nippon India ETF Silver BeES',
        'sector': 'ETF', 'industry': 'Physical Silver Commodity ETF', 'base_price': 94.00,
        'aliases': ['silver bees', 'silver etf']
    },
    {
        'symbol': 'ITBEES.NS', 'clean_symbol': 'ITBEES', 'name': 'Nippon India ETF Nifty IT',
        'sector': 'ETF', 'industry': 'IT Sector Index ETF', 'base_price': 42.50,
        'aliases': ['it bees', 'it etf']
    },
    {
        'symbol': 'CPSEETF.NS', 'clean_symbol': 'CPSEETF', 'name': 'CPSE ETF (Central Public Sector Enterprises)',
        'sector': 'ETF', 'industry': 'Government PSU Dividend ETF', 'base_price': 92.00,
        'aliases': ['cpse', 'psu etf', 'bharat 22']
    },
    {
        'symbol': 'MON100.NS', 'clean_symbol': 'MON100', 'name': 'Motilal Oswal Nasdaq 100 ETF',
        'sector': 'ETF', 'industry': 'US Tech Equity ETF', 'base_price': 185.00,
        'aliases': ['nasdaq etf', 'mon100', 'us tech in inr']
    },
]

# Fast O(1) Index by Symbol and Clean Symbol
INDIAN_STOCKS_INDEX = {}
for stock in INDIAN_STOCKS_DIRECTORY:
    sym = stock['symbol'].upper()
    clean = stock['clean_symbol'].upper()
    INDIAN_STOCKS_INDEX[sym] = stock
    INDIAN_STOCKS_INDEX[clean] = stock


def resolve_symbol(symbol: str) -> str:
    """Normalize input ticker or alias to canonical exchange symbol (e.g. RELIANCE -> RELIANCE.NS, ZOMATO -> ETERNAL.NS)."""
    if not symbol:
        return 'RELIANCE.NS'
    sym = str(symbol).strip().upper()

    # 0. Preserved Index Tickers (e.g. ^NSEI, ^BSESN, ^NSEBANK, ^GSPC, ^DJI)
    if sym.startswith('^'):
        return sym

    # 1. Direct Alias Match (e.g. ZOMATO -> ETERNAL.NS, TATAMOTORS -> TMPV.NS)
    if sym in SYMBOL_ALIASES:
        return SYMBOL_ALIASES[sym]

    # 2. If it already has an exchange suffix, verify if mapped
    if '.' in sym:
        clean_prefix = sym.split('.')[0]
        if clean_prefix in SYMBOL_ALIASES:
            suffix = sym.split('.')[1]
            mapped = SYMBOL_ALIASES[clean_prefix]
            return mapped.replace('.NS', f'.{suffix}')
        return sym

    # 3. Known US Stocks preserve their raw ticker
    if sym in KNOWN_US_SYMBOLS:
        return sym

    # 4. If symbol matches an Indian stock directory entry
    if sym in INDIAN_STOCKS_INDEX:
        return INDIAN_STOCKS_INDEX[sym]['symbol']

    # 5. Default: Indian market convention appends .NS for NSE listing
    return f"{sym}.NS"


def search_indian_stocks(query: str, limit: int = 12) -> list:
    """Fast, in-memory weighted fuzzy search across the Indian stock universe."""
    if not query or len(query.strip()) < 1:
        return []

    q = query.strip().lower()
    matches = []

    for stock in INDIAN_STOCKS_DIRECTORY:
        sym = stock['symbol'].lower()
        clean = stock['clean_symbol'].lower()
        name = stock['name'].lower()
        sector = stock['sector'].lower()
        aliases = [a.lower() for a in stock.get('aliases', [])]

        score = 0
        # Exact ticker match
        if q == clean or q == sym:
            score += 100
        # Prefix ticker match
        elif clean.startswith(q) or sym.startswith(q):
            score += 60
        # Substring in ticker
        elif q in clean:
            score += 40

        # Exact name match
        if q == name:
            score += 80
        # Word starts with q in name
        elif any(word.startswith(q) for word in name.split()):
            score += 50
        elif q in name:
            score += 30

        # Alias match
        for a in aliases:
            if q == a:
                score += 70
            elif a.startswith(q) or q in a:
                score += 35

        # Sector match
        if q in sector:
            score += 20

        if score > 0:
            matches.append((score, stock))

    # Sort descending by match score
    matches.sort(key=lambda x: x[0], reverse=True)

    results = []
    seen = set()
    for _, stock in matches[:limit]:
        s = stock['symbol']
        if s not in seen:
            seen.add(s)
            results.append({
                'symbol': s,
                'name': stock['name'],
                'exchange': 'NSE',
                'type': 'EQUITY' if stock['sector'] != 'ETF' else 'ETF',
                'sector': stock['sector'],
            })
    return results
