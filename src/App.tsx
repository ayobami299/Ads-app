import { useState, useEffect } from 'react';
import { MonetizationStats, AdClickLog } from './types.ts';
import { AnalyticsPanel } from './components/AnalyticsPanel.tsx';
import { TextConverter } from './components/TextConverter.tsx';
import { JsonBeautifier } from './components/JsonBeautifier.tsx';
import { LeaderboardAd, InFeedAd, SkyscraperAd, InterstitialModal, VerseAdWidget, VerseAdFloatingWidget } from './components/AdPlacements.tsx';
import { Sparkles, Terminal, Bell, AlertTriangle, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'reward';
  amount?: number;
}

export default function App() {
  // 1. Core Monetization and Performance States
  const [stats, setStats] = useState<MonetizationStats>(() => {
    const saved = localStorage.getItem('devhub_stats');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return { impressions: 0, clicks: 0, earnings: 0.00, cpm: 4.50 };
  });

  const [logs, setLogs] = useState<AdClickLog[]>(() => {
    const saved = localStorage.getItem('devhub_logs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // 2. Interstitial Ad control
  const [interstitialState, setInterstitialState] = useState<{
    isOpen: boolean;
    pendingJson: string;
    pendingCallback: ((formatted: string) => void) | null;
  }>({
    isOpen: false,
    pendingJson: '',
    pendingCallback: null,
  });

  // 3. Toasts list for premium in-feed alerts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // 4. Sticky footer banner visibility
  const [showFooterBanner, setShowFooterBanner] = useState<boolean>(true);

  // 4b. Auto entry popup toggler state (enabled by default)
  const [entryPopupEnabled, setEntryPopupEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('devhub_entry_popup');
    return saved !== null ? saved === 'true' : true;
  });

  // Sync to local storage for persistent testing
  useEffect(() => {
    localStorage.setItem('devhub_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('devhub_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('devhub_entry_popup', entryPopupEnabled.toString());
  }, [entryPopupEnabled]);

  // Initial mount load: simulate base persistent traffic (+3 impressions) and launch popup ad on entrance
  useEffect(() => {
    // Timeout to let DOM load beautifully
    const timer = setTimeout(() => {
      logImpression(3, 'Global Asset Page Load');
      addToast('Traffic stream active: standard layouts loaded', 'info');
    }, 800);

    let popupTimer: NodeJS.Timeout;
    if (entryPopupEnabled) {
      popupTimer = setTimeout(() => {
        setInterstitialState((prev) => ({
          ...prev,
          isOpen: true,
        }));
        addToast('Sponsorship Break: Fullscreen entry ad loaded', 'reward');
      }, 1500);
    }

    return () => {
      clearTimeout(timer);
      if (popupTimer) clearTimeout(popupTimer);
    };
  }, []);

  // 5. Toast management helper
  const addToast = (message: string, type: 'success' | 'info' | 'reward', amount?: number) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type, amount }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Helper: append to click & traffic activity logs
  const appendLog = (placement: string, payout: number, type: 'click' | 'impression' | 'surge') => {
    const timeStr = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const newLog: AdClickLog = {
      id: Date.now().toString() + Math.random().toString(),
      timestamp: timeStr,
      placement,
      payout,
      type,
    };

    setLogs((prev) => [newLog, ...prev].slice(0, 40));
  };

  // Formula: increment impression views
  const logImpression = (count = 1, source = 'Banner Impressions') => {
    setStats((prev) => {
      const addedEarnings = (count * prev.cpm) / 1000;
      return {
        ...prev,
        impressions: prev.impressions + count,
        earnings: prev.earnings + addedEarnings,
      };
    });
    appendLog(source, (count * stats.cpm) / 1000, 'impression');
  };

  // Triggered when any ad slot is clicked
  const handleAdClick = (id: string, placementName: string, payoutBonus: number) => {
    setStats((prev) => ({
      ...prev,
      clicks: prev.clicks + 1,
      earnings: prev.earnings + payoutBonus,
    }));
    
    appendLog(placementName, payoutBonus, 'click');
    addToast(`CPC Click counted on "${placementName}"`, 'reward', payoutBonus);
  };

  // Trigger Traffic Surge (for rapid testing +100 impressions)
  const handleTriggerSurge = () => {
    setStats((prev) => {
      const addedRevenue = (100 * prev.cpm) / 1000;
      return {
        ...prev,
        impressions: prev.impressions + 100,
        earnings: prev.earnings + addedRevenue,
      };
    });
    appendLog('Traffic Pulse (100 Views)', (100 * stats.cpm) / 1000, 'surge');
    addToast('Simulated visitors surged! (+100 Impressions Logged)', 'success');
  };

  // Reset Monetization values
  const handleReset = () => {
    setStats({
      impressions: 3,
      clicks: 0,
      earnings: (3 * 4.50) / 1000,
      cpm: 4.50,
    });
    setLogs([]);
    addToast('Monetization states reset to factory parameters', 'info');
  };

  // Toggle Auto-Entry Popup Ad on website load
  const handleToggleEntryPopup = () => {
    setEntryPopupEnabled((prev) => {
      const nextVal = !prev;
      addToast(nextVal ? 'On-Entry Popup Ads activated' : 'On-Entry Popup Ads deactivated', 'info');
      return nextVal;
    });
  };

  // Update CPM
  const handleUpdateCpm = (newCpm: number) => {
    setStats((prev) => ({
      ...prev,
      cpm: newCpm,
    }));
    addToast(`Global CPM Rate set to $${newCpm.toFixed(2)}`, 'success');
  };

  // Activity logger trigger (when tool interactions trigger ads reload)
  const handleActivityLog = (activityName: string, adImpressionValue: number) => {
    logImpression(adImpressionValue, activityName);
  };

  // Trigger JSON Beautifier formatter, with conditional interstitial
  const handleTriggerFormatWithInterstitial = (
    jsonText: string,
    callback: (formattedText: string) => void
  ) => {
    // Open interstitial overlay
    setInterstitialState({
      isOpen: true,
      pendingJson: jsonText,
      pendingCallback: callback,
    });
  };

  // Handle Interstitial Close Event
  const handleCloseInterstitial = (clickedAd: boolean) => {
    const { pendingJson, pendingCallback } = interstitialState;

    // Reset interstitial status
    setInterstitialState({
      isOpen: false,
      pendingJson: '',
      pendingCallback: null,
    });

    // 1. Log ad view
    logImpression(1, 'Interstitial Ad Impression');

    // 2. If user clicked the ad, grant large CPC payout bonus ($1.25)
    if (clickedAd) {
      handleAdClick('interstitial', 'Fullscreen Interstitial', 1.25);
    }

    // 3. Execute original JSON formatting logic on current text
    if (pendingCallback && pendingJson) {
      try {
        const cleanObj = JSON.parse(pendingJson);
        const formatted = JSON.stringify(cleanObj, null, 4);
        pendingCallback(formatted);
        addToast('JSON schema converted & formatted successfully', 'success');
      } catch (err: any) {
        addToast(`Parsing Error: ${err.message}`, 'info');
      }
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 font-sans min-h-screen flex flex-col antialiased selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* Dynamic Toast Alerts Container Floating on top */}
      <div className="fixed top-20 right-6 z-50 pointer-events-none flex flex-col gap-2 max-w-sm w-full">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              className={`p-4 rounded-xl border flex items-start gap-3 pointer-events-auto shadow-2xl ${
                toast.type === 'reward'
                  ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300'
                  : toast.type === 'success'
                  ? 'bg-slate-950/85 border-blue-500/20 text-slate-200'
                  : 'bg-slate-950/85 border-slate-800 text-slate-300'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {toast.type === 'reward' ? (
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
                ) : toast.type === 'success' ? (
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                ) : (
                  <Bell className="w-4 h-4 text-slate-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold leading-normal">{toast.message}</p>
                {toast.type === 'reward' && toast.amount && (
                  <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full mt-1.5 inline-block font-mono">
                    Simulation Reward: +${toast.amount.toFixed(2)} CPC
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 1. Header Leaderboard ad place */}
      <LeaderboardAd onAdClick={handleAdClick} />

      {/* 2. Brand Sticky Top Header bar */}
      <header className="h-16 flex items-center justify-between px-6 sm:px-8 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 shadow-lg">
        <div className="flex items-center gap-3 w-5/12 sm:w-auto">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/20 shrink-0">⚡</div>
          <span className="text-base sm:text-xl font-bold tracking-tight truncate">
            DevHub <span className="text-blue-500 italic">Utilities</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest shrink-0">Ad Simulation Live</span>
          </div>
          <div className="text-xs text-slate-500 font-mono hidden sm:block">v2.4.0-stable</div>
        </div>
      </header>

      {/* 3. Bento Grid Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-12 gap-5 items-start">
        
        {/* Tool #01 Character toolkit (col-span-8) */}
        <div className="col-span-12 lg:col-span-8">
          <TextConverter 
            onActivityLog={handleActivityLog}
            addToast={addToast}
          />
        </div>

        {/* Live Simulation Analytics panel (col-span-4) */}
        <div className="col-span-12 lg:col-span-4 lg:row-span-2 space-y-5">
          <AnalyticsPanel 
            stats={stats}
            logs={logs}
            onTriggerSurge={handleTriggerSurge}
            onReset={handleReset}
            onUpdateCpm={handleUpdateCpm}
            entryPopupEnabled={entryPopupEnabled}
            onToggleEntryPopup={handleToggleEntryPopup}
          />
        </div>

        {/* In Feed native banner element (col-span-8) */}
        <div className="col-span-12 lg:col-span-8">
          <InFeedAd onAdClick={handleAdClick} />
        </div>

        {/* Tool #02 High performance schema format and beautifier (col-span-8) */}
        <div className="col-span-12 lg:col-span-8">
          <JsonBeautifier 
            onTriggerFormatWithInterstitial={handleTriggerFormatWithInterstitial}
            addToast={addToast}
          />
        </div>

        {/* Skyscraper & Verse Community ad layout on sidebar (col-span-4) */}
        <div className="col-span-12 lg:col-span-4 space-y-5">
          <VerseAdWidget onAdClick={handleAdClick} />
          <SkyscraperAd onAdClick={handleAdClick} />
        </div>

      </main>

      {/* 4. Fullscreen Interstitial Ad modal container */}
      <InterstitialModal 
        isOpen={interstitialState.isOpen}
        onClose={handleCloseInterstitial}
      />

      {/* Verse Floating Widget (Telegram Spotlight Promotion) */}
      <VerseAdFloatingWidget onAdClick={handleAdClick} />

      {/* 5. Sticky Dismissable footer sponsor slot */}
      {showFooterBanner && (
        <footer id="stickyFooter" className="fixed bottom-0 left-0 right-0 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/80 py-2.5 px-4 flex justify-center items-center z-40 shadow-2xl animate-fade-in">
          <div className="w-full max-w-4xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 max-w-[85%]">
              <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-black uppercase tracking-wider hidden sm:inline shrink-0">
                Ad
              </span>
              <p 
                id="footerNordCta"
                className="text-xs text-slate-300 font-semibold truncate cursor-pointer hover:text-blue-400 transition-colors"
                onClick={() => handleAdClick('sticky-footer', 'Sticky Footer', 0.25)}
              >
                🔒 <strong className="text-white">NordVPN Offer:</strong> Secure your cloud dev instances and local traffic workflows. Save 65% on plans.
              </p>
            </div>
            <button 
              id="closeFooterAdBtn"
              onClick={() => {
                setShowFooterBanner(false);
                addToast('Sponsor footer minimized.', 'info');
              }}
              className="text-slate-500 hover:text-slate-300 text-lg font-bold font-mono px-2 py-0.5 rounded hover:bg-slate-900 transition-colors"
            >
              ×
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
