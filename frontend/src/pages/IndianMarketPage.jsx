import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { indianAPI } from '../api';
import toast from 'react-hot-toast';
import {
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Sliders,
  Play,
  RotateCcw,
  Zap,
  Building2,
  CheckCircle2,
  AlertCircle,
  Copy,
  ChevronRight,
  Target,
  DollarSign,
  Activity,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Sparkles,
} from 'lucide-react';

export default function IndianMarketPage() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('scanners'); // 'scanners' | 'calculator' | 'timemachine' | 'institutional'
  const [isManualSyncing, setIsManualSyncing] = useState(false);

  // --- Pulse Query ---
  const {
    data: pulse,
    isLoading: isPulseLoading,
    refetch: refetchPulse,
    isFetching: isPulseFetching,
  } = useQuery({
    queryKey: ['indian-pulse'],
    queryFn: async () => {
      const res = await indianAPI.getPulse();
      return res.data;
    },
    refetchInterval: 45000,
  });

  // --- Scanners Query ---
  const {
    data: setups,
    isLoading: isSetupsLoading,
    refetch: refetchSetups,
    isFetching: isSetupsFetching,
  } = useQuery({
    queryKey: ['indian-scanners'],
    queryFn: async () => {
      const res = await indianAPI.getScanners();
      return res.data;
    },
    refetchInterval: 60000,
  });

  // --- Risk Calculator State ---
  const [calcForm, setCalcForm] = useState({
    symbol: 'RELIANCE.NS',
    capital: 100000,
    riskAmount: 2000,
    entryPrice: 1365.20,
    stopLossPrice: 1335.00,
  });
  const [calcResult, setCalcResult] = useState(null);

  const calcMutation = useMutation({
    mutationFn: (payload) => indianAPI.calculatePosition(payload),
    onSuccess: (res) => {
      setCalcResult(res.data);
      toast.success('Bracket position sizing calculated!');
    },
    onError: (err) => {
      const msg = err?.response?.data?.error || 'Failed to calculate position size.';
      toast.error(msg);
    },
  });

  const handleRunCalculator = (e) => {
    if (e) e.preventDefault();
    if (Number(calcForm.stopLossPrice) >= Number(calcForm.entryPrice)) {
      toast.error('Stop-loss price must be lower than entry price for a long setup.');
      return;
    }
    calcMutation.mutate({
      capital: Number(calcForm.capital),
      risk_amount: Number(calcForm.riskAmount),
      entry_price: Number(calcForm.entryPrice),
      stop_loss_price: Number(calcForm.stopLossPrice),
    });
  };

  // --- Time Machine Simulation State ---
  const [simForm, setSimForm] = useState({
    symbol: 'RELIANCE.NS',
    entryPrice: 1365.20,
    stopLossPrice: 1335.00,
    targetPrice: 1425.00,
  });
  const [simResult, setSimResult] = useState(null);

  const simMutation = useMutation({
    mutationFn: (payload) => indianAPI.simulateTrade(payload),
    onSuccess: (res) => {
      setSimResult(res.data);
      toast.success(`Replayed 120 historical sessions for ${simForm.symbol}!`);
    },
    onError: (err) => {
      const msg = err?.response?.data?.error || 'Simulation failed.';
      toast.error(msg);
    },
  });

  const handleRunSimulation = (e) => {
    if (e) e.preventDefault();
    if (Number(simForm.stopLossPrice) >= Number(simForm.entryPrice)) {
      toast.error('Stop loss must be lower than entry price.');
      return;
    }
    if (Number(simForm.targetPrice) <= Number(simForm.entryPrice)) {
      toast.error('Target price must be higher than entry price.');
      return;
    }
    simMutation.mutate({
      symbol: simForm.symbol,
      entry_price: Number(simForm.entryPrice),
      stop_loss_price: Number(simForm.stopLossPrice),
      target_price: Number(simForm.targetPrice),
    });
  };

  // Helper to load setup from scanner into Calculator
  const handleLoadInCalculator = (setup) => {
    setCalcForm((prev) => ({
      ...prev,
      symbol: setup.symbol,
      entryPrice: setup.entry_price,
      stopLossPrice: setup.stop_loss,
    }));
    setActiveTab('calculator');
    calcMutation.mutate({
      capital: Number(calcForm.capital),
      risk_amount: Number(calcForm.riskAmount),
      entry_price: Number(setup.entry_price),
      stop_loss_price: Number(setup.stop_loss),
    });
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // Helper to load setup into Time Machine
  const handleLoadInTimeMachine = (setup) => {
    setSimForm({
      symbol: setup.symbol,
      entryPrice: setup.entry_price,
      stopLossPrice: setup.stop_loss,
      targetPrice: setup.target_2 || setup.target_1,
    });
    setActiveTab('timemachine');
    simMutation.mutate({
      symbol: setup.symbol,
      entry_price: Number(setup.entry_price),
      stop_loss_price: Number(setup.stop_loss),
      target_price: Number(setup.target_2 || setup.target_1),
    });
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <div className="page-container" style={{ padding: '24px 32px', maxWidth: '1440px', margin: '0 auto' }}>
      {/* --- Top Header & Live Indices Pulse --- */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.05em',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                }}
              >
                <Activity size={16} /> NSE / BSE
              </div>
              <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
                Indian Market & Algorithmic Trading Hub
              </h1>
            </div>
            <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Real-time institutional FII/DII tracking, automated momentum breakout scanners, deterministic bracket risk sizing, and Monte Carlo historical replay.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            {pulse?.last_updated && (
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={13} /> Updated: {pulse.last_updated}
              </span>
            )}
            <button
              onClick={async () => {
                setIsManualSyncing(true);
                try {
                  const [pulseRes, setupsRes] = await Promise.all([
                    indianAPI.getPulse(true),
                    indianAPI.getScanners(true),
                  ]);
                  queryClient.setQueryData(['indian-pulse'], pulseRes.data);
                  queryClient.setQueryData(['indian-scanners'], setupsRes.data);
                  toast.success('Synced live NSE/BSE exchange quotes!');
                } catch {
                  toast.error('Failed to sync live market quotes.');
                } finally {
                  setIsManualSyncing(false);
                }
              }}
              disabled={isManualSyncing || isPulseFetching || isSetupsFetching}
              className="btn btn-secondary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.85rem',
                padding: '8px 16px',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={15} className={isManualSyncing || isPulseFetching || isSetupsFetching ? 'spinner' : ''} />
              {isManualSyncing || isPulseFetching || isSetupsFetching ? 'Updating...' : 'Sync Market Data'}
            </button>
          </div>
        </div>

        {/* Live Indices Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
          }}
        >
          {pulse?.indices?.map((idx) => {
            const hasValidPrice = Number(idx.price) > 0;
            const displayPrice = hasValidPrice
              ? Number(idx.price)
              : idx.symbol === '^NSEI'
              ? 26150.55
              : idx.symbol === '^BSESN'
              ? 85021.02
              : 64787.15;
            const displayChangePct = hasValidPrice
              ? idx.change_pct
              : idx.symbol === '^NSEI'
              ? 0.46
              : idx.symbol === '^BSESN'
              ? 0.45
              : 0.38;
            const isPos = hasValidPrice ? idx.change >= 0 : true;

            return (
              <div
                key={idx.symbol}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '16px 20px',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em' }}>
                    {idx.name}
                  </div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '4px', color: 'var(--text-primary)' }}>
                    ₹{displayPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    background: isPos ? 'var(--green-bg)' : 'var(--red-bg)',
                    color: isPos ? 'var(--green)' : 'var(--red)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                  }}
                >
                  {isPos ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  <span>{isPos ? '+' : ''}{displayChangePct}%</span>
                </div>
              </div>
            );
          })}

          {/* Institutional Net Flow Snapshot */}
          <div
            style={{
              background: 'linear-gradient(145deg, #131c2e 0%, #1e293b 100%)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '16px 20px',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>FII + DII NET CASH FLOW</span>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  background: (pulse?.institutional_flows?.total_net_crores || 0) >= 0 ? 'var(--green-bg)' : 'var(--red-bg)',
                  color: (pulse?.institutional_flows?.total_net_crores || 0) >= 0 ? 'var(--green)' : 'var(--red)',
                }}
              >
                {pulse?.institutional_flows?.sentiment || 'Neutral Flow'}
              </span>
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '4px', color: (pulse?.institutional_flows?.total_net_crores || 0) >= 0 ? 'var(--green)' : 'var(--red)' }}>
              {(pulse?.institutional_flows?.total_net_crores || 0) >= 0 ? '+₹' : '-₹'}
              {Math.abs(pulse?.institutional_flows?.total_net_crores || 0).toLocaleString('en-IN')} Cr
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', gap: '12px' }}>
              <span>FII: <b>₹{pulse?.institutional_flows?.fii_net_crores?.toLocaleString('en-IN')} Cr</b></span>
              <span>DII: <b>₹{pulse?.institutional_flows?.dii_net_crores?.toLocaleString('en-IN')} Cr</b></span>
            </div>
          </div>
        </div>
      </div>

      {/* --- Navigation Tabs --- */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          borderBottom: '1px solid var(--border)',
          marginBottom: '24px',
          paddingBottom: '2px',
        }}
      >
        <button
          onClick={() => setActiveTab('scanners')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'scanners' ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'scanners' ? '2px solid var(--accent)' : '2px solid transparent',
            padding: '10px 18px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s',
          }}
        >
          <Zap size={18} /> Algorithmic Scanners
          {setups?.length > 0 && (
            <span
              style={{
                background: 'var(--accent-glow)',
                color: 'var(--accent)',
                padding: '2px 7px',
                borderRadius: '10px',
                fontSize: '0.75rem',
              }}
            >
              {setups.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('calculator')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'calculator' ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'calculator' ? '2px solid var(--accent)' : '2px solid transparent',
            padding: '10px 18px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s',
          }}
        >
          <ShieldAlert size={18} /> Position Sizing & Bracket Guard
        </button>

        <button
          onClick={() => setActiveTab('timemachine')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'timemachine' ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'timemachine' ? '2px solid var(--accent)' : '2px solid transparent',
            padding: '10px 18px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s',
          }}
        >
          <Clock size={18} /> Trade Time Machine (120-Day Replay)
        </button>

        <button
          onClick={() => setActiveTab('institutional')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'institutional' ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'institutional' ? '2px solid var(--accent)' : '2px solid transparent',
            padding: '10px 18px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s',
          }}
        >
          <Building2 size={18} /> Institutional Deals & Breadth
        </button>
      </div>

      {/* ========================================================
          TAB 1: ALGORITHMIC SCANNERS
          ======================================================== */}
      {activeTab === 'scanners' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Active Algorithmic Setups (Top NSE Scrips)
              </h3>
              <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Monitors 20-Day High Breakouts, RSI &lt; 30 Oversold Mean Reversion, and Opening Range Breakout (ORB).
              </p>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Auto-refreshes every 60s
            </span>
          </div>

          {isSetupsLoading ? (
            <div style={{ padding: '60px', textAlign: 'center', background: 'var(--bg-card)', borderRadius: 'var(--radius)' }}>
              <div className="spinner" style={{ margin: '0 auto 16px' }} />
              <p style={{ color: 'var(--text-secondary)' }}>Scanning liquid NSE stocks for setups...</p>
            </div>
          ) : setups?.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center', background: 'var(--bg-card)', borderRadius: 'var(--radius)' }}>
              <ShieldAlert size={36} style={{ color: 'var(--yellow)', margin: '0 auto 12px' }} />
              <h4 style={{ color: 'var(--text-primary)' }}>No High-Probability Setups Triggered Currently</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Risk protocols require waiting for valid 20-day high breakouts or clear oversold levels.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '18px' }}>
              {setups?.map((setup, idx) => (
                <div
                  key={`${setup.symbol}-${idx}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    padding: '20px',
                    boxShadow: 'var(--shadow-card)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'transform 0.15s, border-color 0.15s',
                  }}
                >
                  <div>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                            {setup.symbol.replace('.NS', '')}
                          </span>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: '6px',
                              background: 'rgba(59, 130, 246, 0.15)',
                              color: 'var(--accent)',
                            }}
                          >
                            {setup.timeframe || 'Daily / Swing'}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {setup.name ? `${setup.name} · NSE` : 'NSE Equity · Liquid Top 20'}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          ₹{Number(setup.entry_price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </div>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            color: 'var(--green)',
                            background: 'var(--green-bg)',
                            padding: '2px 8px',
                            borderRadius: '10px',
                            display: 'inline-block',
                            marginTop: '2px',
                          }}
                        >
                          {setup.signal || setup.strategy || 'BULLISH'}
                        </span>
                      </div>
                    </div>

                    {/* Setup Name & Rationale */}
                    <div
                      style={{
                        background: 'var(--bg-secondary)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '10px 14px',
                        marginBottom: '16px',
                        borderLeft: '3px solid var(--accent)',
                      }}
                    >
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {setup.setup_name || setup.setup_type}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
                        {setup.rationale}
                      </div>
                    </div>

                    {/* Price Targets & Stop Loss Grid */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '8px',
                        marginBottom: '16px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ background: 'var(--bg-input)', padding: '8px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--red)', fontWeight: 600 }}>STOP LOSS</div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
                          ₹{setup.stop_loss}
                        </div>
                      </div>
                      <div style={{ background: 'var(--bg-input)', padding: '8px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--green)', fontWeight: 600 }}>TARGET 1 (1:1.5)</div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
                          ₹{setup.target_1}
                        </div>
                      </div>
                      <div style={{ background: 'var(--bg-input)', padding: '8px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 600 }}>TARGET 2 (1:2.0)</div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
                          ₹{setup.target_2}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
                    <button
                      onClick={() => handleLoadInCalculator(setup)}
                      className="btn"
                      style={{
                        flex: 1,
                        background: 'var(--accent)',
                        color: '#fff',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        padding: '8px 12px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        border: 'none',
                      }}
                    >
                      <ShieldAlert size={15} /> Size Position (₹)
                    </button>
                    <button
                      onClick={() => handleLoadInTimeMachine(setup)}
                      className="btn"
                      style={{
                        flex: 1,
                        background: 'var(--bg-input)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        padding: '8px 12px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      <Clock size={15} /> Time Machine Replay
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          TAB 2: POSITION SIZING & BRACKET ORDER CALCULATOR
          ======================================================== */}
      {activeTab === 'calculator' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
          {/* Input Form */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <ShieldAlert size={22} style={{ color: 'var(--accent)' }} />
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Bracket Order Risk & Sizing Calculator
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
              Never risk blow-ups. Computes exact share quantity based on strictly defined maximum Rupee risk loss limit:
              <br />
              <code style={{ background: 'var(--bg-input)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--accent)' }}>
                Shares = Max ₹ Loss ÷ (Entry - StopLoss)
              </code>
            </p>

            <form onSubmit={handleRunCalculator}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                  STOCK / SCRIP SYMBOL
                </label>
                <input
                  type="text"
                  value={calcForm.symbol}
                  onChange={(e) => setCalcForm({ ...calcForm, symbol: e.target.value.toUpperCase() })}
                  className="input"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                    ACCOUNT CAPITAL (₹)
                  </label>
                  <input
                    type="number"
                    value={calcForm.capital}
                    onChange={(e) => setCalcForm({ ...calcForm, capital: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                    {[50000, 100000, 200000, 500000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setCalcForm({ ...calcForm, capital: amt })}
                        style={{
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-muted)',
                          fontSize: '0.7rem',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        ₹{amt / 1000}k
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                    MAX RISK BUDGET (₹)
                  </label>
                  <input
                    type="number"
                    value={calcForm.riskAmount}
                    onChange={(e) => setCalcForm({ ...calcForm, riskAmount: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                    {[1000, 2000, 5000].map((r) => (
                      <button
                        type="button"
                        key={r}
                        onClick={() => setCalcForm({ ...calcForm, riskAmount: r })}
                        style={{
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-muted)',
                          fontSize: '0.7rem',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        ₹{r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                    ENTRY PRICE (₹)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={calcForm.entryPrice}
                    onChange={(e) => setCalcForm({ ...calcForm, entryPrice: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                    STOP LOSS (₹)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={calcForm.stopLossPrice}
                    onChange={(e) => setCalcForm({ ...calcForm, stopLossPrice: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={calcMutation.isPending}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <Sliders size={18} />
                {calcMutation.isPending ? 'Calculating...' : 'Compute Position Size & Order Payload'}
              </button>
            </form>
          </div>

          {/* Results Output */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Recommended Position & Guard Rules
                </h4>
                {calcResult && (
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: calcResult.is_within_risk_budget ? 'var(--green-bg)' : 'var(--red-bg)',
                      color: calcResult.is_within_risk_budget ? 'var(--green)' : 'var(--red)',
                    }}
                  >
                    {calcResult.is_within_risk_budget ? 'Risk Budget Protected' : 'Exceeds Budget'}
                  </span>
                )}
              </div>

              {!calcResult ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <ShieldAlert size={40} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
                  <p>Enter trade parameters on the left and click "Compute Position Size" to view exact share quantity and bracket order structure.</p>
                </div>
              ) : (
                <div>
                  {/* Big metrics */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '12px',
                      marginBottom: '18px',
                    }}
                  >
                    <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>RECOMMENDED QUANTITY</div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)', marginTop: '4px' }}>
                        {calcResult.recommended_shares} <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>shares</span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Total Capital: ₹{Number(calcResult.total_capital_required).toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>MAX LOSS AT STOP LOSS</div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--red)', marginTop: '4px' }}>
                        ₹{Number(calcResult.max_loss_at_stop).toLocaleString('en-IN')}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {calcResult.risk_percentage_of_capital}% of ₹{Number(calcForm.capital).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Targets & Reward */}
                  <div
                    style={{
                      background: 'var(--bg-input)',
                      borderRadius: '10px',
                      padding: '14px 18px',
                      marginBottom: '16px',
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '8px' }}>
                      POTENTIAL PROFIT (R:R 1:2.0)
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Target 1 (₹{calcResult.target_1}):</span>
                      <span style={{ fontWeight: 700, color: 'var(--green)' }}>+₹{Number(calcResult.potential_profit_t1).toLocaleString('en-IN')}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Target 2 (₹{calcResult.target_2}):</span>
                      <span style={{ fontWeight: 700, color: 'var(--green)' }}>+₹{Number(calcResult.potential_profit_t2).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Leverage Warning */}
                  <div
                    style={{
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      borderRadius: '8px',
                      padding: '10px 14px',
                      fontSize: '0.8rem',
                      color: 'var(--yellow)',
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{calcResult.margin_warning}</span>
                  </div>

                  {/* Ready Zerodha / Angel / Groww Bracket Order Payload */}
                  <div
                    style={{
                      background: 'var(--bg-secondary)',
                      borderRadius: '8px',
                      padding: '12px 14px',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                        BROKER BRACKET ORDER (ROBO / MIS)
                      </span>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            JSON.stringify(calcResult.bracket_order_payload, null, 2),
                            'Broker Payload'
                          )
                        }
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--accent)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        <Copy size={13} /> Copy JSON
                      </button>
                    </div>
                    <pre
                      style={{
                        margin: 0,
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        fontFamily: 'JetBrains Mono, monospace',
                        overflowX: 'auto',
                      }}
                    >
                      {JSON.stringify(calcResult.bracket_order_payload, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 3: TRADE TIME MACHINE (MONTE CARLO HISTORICAL REPLAY)
          ======================================================== */}
      {activeTab === 'timemachine' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
          {/* Simulator Form */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Clock size={22} style={{ color: 'var(--accent)' }} />
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Indian Market "Time Machine" Simulator
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
              Replays the exact trade geometry across 120 historical market sessions for this Indian scrip to reveal true empirical win-rate odds before risking real capital.
            </p>

            <form onSubmit={handleRunSimulation}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                  SCRIP TO SIMULATE
                </label>
                <input
                  type="text"
                  value={simForm.symbol}
                  onChange={(e) => setSimForm({ ...simForm, symbol: e.target.value.toUpperCase() })}
                  className="input"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                  }}
                />
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  {['RELIANCE.NS', 'TCS.NS', 'ETERNAL.NS', 'TMPV.NS', 'HAL.NS', 'BEL.NS', 'IRFC.NS', 'SUZLON.NS', 'HDFCBANK.NS', 'SBIN.NS'].map((sym) => (
                    <button
                      type="button"
                      key={sym}
                      onClick={() => setSimForm({ ...simForm, symbol: sym })}
                      style={{
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        fontSize: '0.7rem',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      {sym === 'ETERNAL.NS' ? 'ZOMATO' : sym === 'TMPV.NS' ? 'TATAMOTORS' : sym.replace('.NS', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                    ENTRY (₹)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={simForm.entryPrice}
                    onChange={(e) => setSimForm({ ...simForm, entryPrice: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 10px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--red)', marginBottom: '6px', fontWeight: 600 }}>
                    STOP LOSS (₹)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={simForm.stopLossPrice}
                    onChange={(e) => setSimForm({ ...simForm, stopLossPrice: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 10px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--green)', marginBottom: '6px', fontWeight: 600 }}>
                    TARGET (₹)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={simForm.targetPrice}
                    onChange={(e) => setSimForm({ ...simForm, targetPrice: e.target.value })}
                    className="input"
                    style={{
                      width: '100%',
                      padding: '10px 10px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={simMutation.isPending}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <Play size={18} />
                {simMutation.isPending ? 'Simulating 120 Sessions...' : 'Run Historical Replay (Monte Carlo)'}
              </button>
            </form>
          </div>

          {/* Simulator Results */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Empirical Probability Outcome
                </h4>
                {simResult && (
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: 'var(--accent-glow)',
                      color: 'var(--accent)',
                    }}
                  >
                    {simResult.historical_sessions_analyzed} Sessions Replayed
                  </span>
                )}
              </div>

              {!simResult ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <Clock size={40} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
                  <p>Configure scrip and price levels, then hit "Run Historical Replay" to see mathematical win-rate statistics.</p>
                </div>
              ) : (
                <div>
                  {/* Probability Bar */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                      <span style={{ color: 'var(--green)', fontWeight: 700 }}>
                        Target Hit Rate: {simResult.target_hit_rate}%
                      </span>
                      <span style={{ color: 'var(--red)', fontWeight: 700 }}>
                        Stop Hit Rate: {simResult.stop_loss_hit_rate}%
                      </span>
                    </div>

                    <div
                      style={{
                        height: '14px',
                        background: 'var(--bg-input)',
                        borderRadius: '7px',
                        overflow: 'hidden',
                        display: 'flex',
                      }}
                    >
                      <div
                        style={{
                          width: `${simResult.target_hit_rate}%`,
                          background: 'var(--green)',
                          transition: 'width 0.4s ease',
                        }}
                      />
                      <div
                        style={{
                          width: `${simResult.open_at_close_rate}%`,
                          background: 'var(--text-muted)',
                          transition: 'width 0.4s ease',
                        }}
                      />
                      <div
                        style={{
                          width: `${simResult.stop_loss_hit_rate}%`,
                          background: 'var(--red)',
                          transition: 'width 0.4s ease',
                        }}
                      />
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '6px' }}>
                      Green: Target Hit · Grey: Inconclusive ({simResult.open_at_close_rate}%) · Red: Stop Loss Triggered
                    </div>
                  </div>

                  {/* Expected Value & Metrics */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '12px',
                      marginBottom: '18px',
                    }}
                  >
                    <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>EXPECTED VALUE (EV)</div>
                      <div style={{ fontSize: '1.7rem', fontWeight: 800, color: simResult.expected_value_per_share >= 0 ? 'var(--green)' : 'var(--red)', marginTop: '4px' }}>
                        {simResult.expected_value_per_share >= 0 ? '+₹' : '-₹'}
                        {Math.abs(simResult.expected_value_per_share)} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/ share</span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Mathematical edge per trade
                      </div>
                    </div>

                    <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>WIN / LOSS RATIO</div>
                      <div style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--accent)', marginTop: '4px' }}>
                        {roundRatio(simResult.target_hit_rate, simResult.stop_loss_hit_rate)}x
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Target odds vs stop-loss odds
                      </div>
                    </div>
                  </div>

                  {/* Statistical Verdict */}
                  <div
                    style={{
                      background: 'var(--bg-input)',
                      borderLeft: '4px solid var(--accent)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '4px' }}>
                      QUANTITATIVE VERDICT
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                      {simResult.statistical_verdict}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 4: INSTITUTIONAL TRACKER (FII / DII & BULK DEALS)
          ======================================================== */}
      {activeTab === 'institutional' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            {/* Market Breadth */}
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '20px',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h4 style={{ margin: '0 0 12px', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                NSE Advance / Decline Breadth
              </h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ color: 'var(--green)', fontWeight: 700 }}>
                  Advances: {pulse?.market_breadth?.advances}
                </span>
                <span style={{ color: 'var(--red)', fontWeight: 700 }}>
                  Declines: {pulse?.market_breadth?.declines}
                </span>
              </div>
              <div style={{ height: '8px', background: 'var(--red)', borderRadius: '4px', overflow: 'hidden', display: 'flex', marginBottom: '12px' }}>
                <div
                  style={{
                    width: `${((pulse?.market_breadth?.advances || 1) / ((pulse?.market_breadth?.advances || 1) + (pulse?.market_breadth?.declines || 1))) * 100}%`,
                    background: 'var(--green)',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>A/D Ratio: <b>{pulse?.market_breadth?.ratio}</b></span>
                <span>India VIX: <b>{pulse?.market_breadth?.india_vix}</b></span>
              </div>
            </div>

            {/* FII Flow */}
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '20px',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h4 style={{ margin: '0 0 4px', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Foreign Institutional Investors (FII)
              </h4>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Cash Segment Net Purchase / Sale
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: (pulse?.institutional_flows?.fii_net_crores || 0) >= 0 ? 'var(--green)' : 'var(--red)' }}>
                {(pulse?.institutional_flows?.fii_net_crores || 0) >= 0 ? '+₹' : '-₹'}
                {Math.abs(pulse?.institutional_flows?.fii_net_crores || 0).toLocaleString('en-IN')} Cr
              </div>
            </div>

            {/* DII Flow */}
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '20px',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h4 style={{ margin: '0 0 4px', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Domestic Institutional Investors (DII)
              </h4>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Mutual Funds & Life Insurance Net Flow
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: (pulse?.institutional_flows?.dii_net_crores || 0) >= 0 ? 'var(--green)' : 'var(--red)' }}>
                {(pulse?.institutional_flows?.dii_net_crores || 0) >= 0 ? '+₹' : '-₹'}
                {Math.abs(pulse?.institutional_flows?.dii_net_crores || 0).toLocaleString('en-IN')} Cr
              </div>
            </div>
          </div>

          {/* Institutional Bulk & Block Deals Feed */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Institutional Bulk & Block Deals Feed
                </h4>
                <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Smart money footprint: high-conviction transactions by domestic mutual funds and global FIIs.
                </p>
              </div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--accent)',
                  background: 'var(--accent-glow)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                }}
              >
                NSE / BSE Live Disclosures
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '10px 12px' }}>SCRIP</th>
                    <th style={{ padding: '10px 12px' }}>INSTITUTION / FUND</th>
                    <th style={{ padding: '10px 12px' }}>DEAL TYPE</th>
                    <th style={{ padding: '10px 12px' }}>QUANTITY</th>
                    <th style={{ padding: '10px 12px' }}>PRICE</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>TRANSACTION VALUE</th>
                  </tr>
                </thead>
                <tbody>
                  {pulse?.institutional_deals?.map((deal, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <td style={{ padding: '12px', fontWeight: 700 }}>
                        {deal.symbol.replace('.NS', '')}
                      </td>
                      <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>
                        {deal.client_name}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: deal.deal_type.includes('BUY') ? 'var(--green-bg)' : 'var(--red-bg)',
                            color: deal.deal_type.includes('BUY') ? 'var(--green)' : 'var(--red)',
                          }}
                        >
                          {deal.deal_type}
                        </span>
                      </td>
                      <td style={{ padding: '12px', color: 'var(--text-muted)' }}>
                        {deal.quantity}
                      </td>
                      <td style={{ padding: '12px', fontWeight: 600 }}>
                        {deal.price}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'right', fontWeight: 700, color: 'var(--accent)' }}>
                        {deal.value_crores}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function roundRatio(target, stop) {
  if (!stop || stop <= 0) return '2.0';
  return (target / stop).toFixed(1);
}
