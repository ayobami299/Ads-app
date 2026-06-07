import React, { useState } from 'react';
import { MonetizationStats, AdClickLog } from '../types.ts';
import { TrendingUp, RefreshCw, Layers, DollarSign, MousePointerClick, BarChart3, Radio, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AnalyticsPanelProps {
  stats: MonetizationStats;
  logs: AdClickLog[];
  onTriggerSurge: () => void;
  onReset: () => void;
  onUpdateCpm: (cpm: number) => void;
  entryPopupEnabled: boolean;
  onToggleEntryPopup: () => void;
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({
  stats,
  logs,
  onTriggerSurge,
  onReset,
  onUpdateCpm,
  entryPopupEnabled,
  onToggleEntryPopup,
}) => {
  const [customCpm, setCustomCpm] = useState<string>(stats.cpm.toString());
  const [showTooltip, setShowTooltip] = useState<boolean>(false);

  const handleCpmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(customCpm);
    if (!isNaN(val) && val >= 0) {
      onUpdateCpm(val);
    }
  };

  return (
    <div id="analyticsPanel" className="space-y-6">
      {/* 1. Live Stats Control Panel */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-emerald-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-emerald-500/5 rounded-full blur-2xl"></div>
        
        <div className="flex justify-between items-start mb-5">
          <div>
            <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Earnings Simulation
            </h3>
            <p className="text-[10px] text-slate-500 mt-1">Simulating technical niche advertisement rates</p>
          </div>
          
          <button 
            id="resetAnalyticsBtn"
            onClick={onReset}
            title="Reset simulation data"
            className="p-1.5 rounded bg-slate-800/80 hover:bg-slate-700 hover:text-white text-slate-400 transition-colors cursor-pointer flex items-center justify-center"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Primary Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 hover:border-slate-700/50 transition-colors">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold tracking-wider">
              <Layers className="w-3 h-3 text-blue-400" />
              <span>Impressions</span>
            </div>
            <p className="text-xl font-mono font-black text-white mt-1.5 tracking-tight group-hover:text-blue-400 transition-colors">
              {stats.impressions.toLocaleString()}
            </p>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 hover:border-slate-700/50 transition-colors">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold tracking-wider">
              <MousePointerClick className="w-3 h-3 text-amber-400" />
              <span>Ad Clicks</span>
            </div>
            <p className="text-xl font-mono font-black text-white mt-1.5 tracking-tight">
              {stats.clicks.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Estimated Earnings Large Hero */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-emerald-500/10 backdrop-blur-sm relative mb-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-emerald-400" />
              Estimated Earnings (USD)
            </span>
            <div className="relative">
              <button 
                id="cpmFormulaHelpBtn"
                onClick={() => setShowTooltip(!showTooltip)}
                className="text-slate-500 hover:text-slate-300 transition-colors p-0.5"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
              {showTooltip && (
                <div className="absolute right-0 bottom-6 w-52 bg-slate-950 border border-slate-800 p-3 rounded-lg shadow-xl text-[10px] text-slate-300 leading-relaxed z-20">
                  <span className="font-bold text-emerald-400 block mb-1">Monetization Formula</span>
                  Earnings = <br />
                  <code className="text-white font-mono">(Impressions × CPM) / 1000</code> <br />
                  + <code className="text-amber-400 font-mono">CPC Click Bonuses</code>
                </div>
              )}
            </div>
          </div>
          <span className="text-3xl font-mono font-black text-emerald-400 mt-1 block tracking-tight">
            ${stats.earnings.toFixed(4)}
          </span>
          <div className="mt-2 pt-2 border-t border-slate-800/50 flex justify-between text-[9px] text-slate-400 font-medium">
            <span>Simulated Ads Active</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live (CPM: ${stats.cpm.toFixed(2)})
            </span>
          </div>
        </div>

        {/* Simulation Controls */}
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80 text-xs">
            <span className="text-slate-300 font-medium font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${entryPopupEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
              Auto Popup on Open
            </span>
            <button
              id="toggleEntryPopupBtn"
              type="button"
              onClick={onToggleEntryPopup}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                entryPopupEnabled ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                  entryPopupEnabled ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <button
            id="trafficSurgeBtn"
            onClick={onTriggerSurge}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2 px-3 rounded-xl font-bold text-xs shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            Simulate Traffic Surge (+100 Imp)
          </button>

          {/* Configuration Form for CPM */}
          <form onSubmit={handleCpmSubmit} className="flex gap-1.5">
            <div className="relative flex-1">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-[10px] font-bold">$</span>
              <input
                id="cpmRateInput"
                type="number"
                step="0.05"
                min="0.10"
                max="50"
                value={customCpm}
                onChange={(e) => setCustomCpm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-slate-700/80 rounded-lg py-1.5 pl-5 pr-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-700 font-mono"
                placeholder="CPM"
              />
            </div>
            <button
              id="updateCpmBtn"
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold hover:text-white transition-colors cursor-pointer"
            >
              Set CPM
            </button>
          </form>
        </div>
      </div>

      {/* 2. Visual Performance Graph (Simulated Mini SVG chart) */}
      <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 shadow-xl">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
          Revenue Distribution
        </h4>
        <div className="space-y-2.5 pt-1">
          {/* Impressions Bar */}
          <div>
            <div className="flex justify-between text-[10px] text-slate-400 font-medium mb-1">
              <span>Traffic Revenue (CPM share)</span>
              <span className="font-mono text-white">${((stats.impressions * stats.cpm) / 1000).toFixed(4)}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (stats.impressions > 0 ? (((stats.impressions * stats.cpm / 1000) / (stats.earnings || 1)) * 100) : 0))}%` }}
              ></div>
            </div>
          </div>

          {/* Click Bounty Bar */}
          <div>
            <div className="flex justify-between text-[10px] text-slate-400 font-medium mb-1">
              <span>CPC Ad Click Bounties</span>
              <span className="font-mono text-white">
                ${(stats.earnings - (stats.impressions * stats.cpm / 1000) > 0 
                  ? (stats.earnings - (stats.impressions * stats.cpm / 1000))
                  : 0
                ).toFixed(4)}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (stats.impressions > 0 ? (((stats.earnings - (stats.impressions * stats.cpm / 1000)) / (stats.earnings || 1)) * 100) : 0))}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Real-Time Ad Click Ledger / Activity Track */}
      <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 shadow-xl flex flex-col max-h-[300px]">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            Live Click Ledger
          </h4>
          <span className="text-[9px] font-semibold bg-slate-900 text-slate-500 px-2 py-0.5 rounded-full uppercase">
            {logs.length} Operations
          </span>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          <AnimatePresence initial={false}>
            {logs.length === 0 ? (
              <div className="h-28 flex flex-col items-center justify-center text-center text-slate-600 gap-1">
                <p className="text-[11px] italic">No click data registered yet.</p>
                <p className="text-[9px]">Click sponsored banners to test simulated rewards.</p>
              </div>
            ) : (
              logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="bg-slate-900 p-2.5 rounded-lg border border-slate-800/80 flex justify-between items-center text-xs font-mono"
                >
                  <div className="truncate pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        log.type === 'click' ? 'bg-amber-400' : log.type === 'surge' ? 'bg-blue-400' : 'bg-slate-500'
                      }`} />
                      <span className="text-slate-200 font-semibold truncate max-w-[120px] inline-block">{log.placement}</span>
                    </div>
                    <span className="text-[9px] text-slate-500 block mt-0.5">{log.timestamp}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`font-bold ${log.payout > 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {log.payout > 0 ? `+$${log.payout.toFixed(2)}` : 'Impression'}
                    </span>
                    <span className="text-[8px] text-slate-600 uppercase tracking-widest block mt-0.5">Logged</span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
