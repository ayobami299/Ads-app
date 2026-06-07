import React, { useEffect, useState } from 'react';
import { AdPlacement } from '../types.ts';
import { DEFAULT_PLACEMENTS } from '../data.ts';
import { X, ExternalLink, Zap, ShieldCheck, Heart, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdProps {
  onAdClick: (id: string, placementName: string, payoutBonus: number) => void;
}

// 1. Top Leaderboard Banner Ad
export const LeaderboardAd: React.FC<AdProps> = ({ onAdClick }) => {
  const ad = DEFAULT_PLACEMENTS.find(p => p.id === 'top-leaderboard')!;
  return (
    <div className="bg-slate-950 py-3 border-b border-slate-800/80 flex flex-col items-center justify-center px-4">
      <span className="text-[9px] text-slate-500 uppercase tracking-widest mb-1.5 font-bold">Sponsored Advertisement</span>
      <div 
        id="topLeaderboardAd"
        className="w-full max-w-[728px] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-xl flex flex-col sm:flex-row items-center justify-between p-4 sm:py-3 sm:px-6 shadow-xl cursor-pointer hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] transition-all group"
        onClick={() => onAdClick(ad.id, ad.name, ad.payoutBonus)}
      >
        <div className="flex flex-col sm:items-start items-center text-center sm:text-left mb-3 sm:mb-0">
          <span className="bg-white/20 text-[10px] px-2.5 py-0.5 rounded-full text-white font-bold tracking-wide uppercase">
            {ad.badge}
          </span>
          <h4 className="text-white font-extrabold text-base sm:text-lg mt-1 group-hover:underline flex items-center gap-1.5">
            {ad.title}
            <ExternalLink className="w-3.5 h-3.5 inline text-slate-200" />
          </h4>
        </div>
        <button className="bg-white text-indigo-900 hover:bg-slate-100 px-4 py-2 rounded-lg font-black text-xs shadow-md shrink-0 transition-transform active:scale-95">
          {ad.ctaText}
        </button>
      </div>
    </div>
  );
};

// 2. In-Feed Native Ad
export const InFeedAd: React.FC<AdProps> = ({ onAdClick }) => {
  const ad = DEFAULT_PLACEMENTS.find(p => p.id === 'in-feed-native')!;
  return (
    <div 
      id="inFeedAd"
      className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer hover:border-slate-700 hover:bg-slate-900/10 active:scale-[0.995] transition-all"
      onClick={() => onAdClick(ad.id, ad.name, ad.payoutBonus)}
    >
      <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center font-black text-lg select-none shrink-0 uppercase border border-amber-500/10 shadow-inner">
          {ad.iconText}
        </div>
        <div>
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-black uppercase tracking-widest border border-amber-500/20">
              {ad.badge}
            </span>
            <h4 className="text-slate-200 font-extrabold text-sm">{ad.title}</h4>
          </div>
          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{ad.description}</p>
        </div>
      </div>
      <button className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs text-slate-200 hover:text-white px-4 py-2 rounded-lg font-black shrink-0 transition-transform active:scale-95 cursor-pointer">
        {ad.ctaText}
      </button>
    </div>
  );
};

// 3. Sidebar Skyscraper Ad
export const SkyscraperAd: React.FC<AdProps> = ({ onAdClick }) => {
  const ad = DEFAULT_PLACEMENTS.find(p => p.id === 'sidebar-skyscraper')!;
  return (
    <div 
      id="sidebarSkyscraperAd"
      className="bg-indigo-600/5 border border-indigo-500/20 rounded-2xl p-6 flex flex-col justify-center items-center text-center h-[340px] relative cursor-pointer group hover:border-indigo-500/40 active:scale-[0.99] transition-all shadow-lg overflow-hidden"
      onClick={() => onAdClick(ad.id, ad.name, ad.payoutBonus)}
    >
      <span className="absolute top-3 left-1/2 -translate-x-1/2 text-[9px] text-indigo-400/50 uppercase tracking-widest font-bold">
        {ad.badge}
      </span>
      
      <div className="space-y-4">
        <div className="w-14 h-14 mx-auto bg-white/10 rounded-2xl flex items-center justify-center font-black text-xl group-hover:scale-105 group-hover:rotate-6 transition-all shadow-inner">
          {ad.iconText}
        </div>
        <div>
          <h4 className="text-slate-200 font-black text-base">{ad.title}</h4>
          <p className="text-[11px] text-slate-500 px-2 mt-2 leading-relaxed">{ad.description}</p>
        </div>
        <span className="inline-block w-full py-2 bg-white text-slate-950 font-black text-xs rounded-lg hover:bg-slate-100 transition-colors shadow-lg active:scale-95">
          {ad.ctaText}
        </span>
      </div>
    </div>
  );
};

// 4. Interstitial Ad Ad Modal overlay
interface InterstitialProps {
  isOpen: boolean;
  onClose: (clickedAd: boolean) => void;
}

export const InterstitialModal: React.FC<InterstitialProps> = ({ isOpen, onClose }) => {
  const ad = DEFAULT_PLACEMENTS.find(p => p.id === 'interstitial')!;
  const [countdown, setCountdown] = useState<number>(3);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen) {
      setCountdown(3);
      timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && countdown === 0) {
      onClose(false);
    }
  }, [countdown, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div id="interstitialModalOverlay" className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center shadow-2xl relative">
        <div className="absolute top-4 right-4 bg-slate-950 border border-slate-800/80 text-[10px] text-slate-400 px-3 py-1 rounded-full font-mono">
          Resuming utility in <span id="adTimerValue" className="font-bold text-white font-mono">{countdown}</span>s...
        </div>
        
        <span className="text-[9px] text-amber-500 font-black uppercase tracking-widest block mb-4">
          {ad.badge}
        </span>
        
        <div className="w-20 h-20 bg-blue-500/10 text-blue-400 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-4 font-black border border-blue-500/20 shadow-lg">
          {ad.iconText}
        </div>
        
        <h3 className="text-xl font-black text-white">{ad.title}</h3>
        <p className="text-xs text-slate-400 mt-2.5 mb-6 leading-relaxed px-2">
          {ad.description}
        </p>
        
        <div className="space-y-2">
          <button 
            id="claimCreditsAdBtn"
            onClick={() => onClose(true)}
            className="w-full bg-white text-slate-950 hover:bg-slate-100 font-extrabold py-3 rounded-xl transition-all text-xs shadow-xl tracking-wide uppercase active:scale-[0.98] cursor-pointer"
          >
            {ad.ctaText}
          </button>
          <button 
            id="closeInterstitialBtn"
            onClick={() => onClose(false)}
            className="text-[10px] text-slate-500 hover:text-slate-300 font-medium font-mono"
          >
            Or wait and automatically resume
          </button>
        </div>
      </div>
    </div>
  );
};

// 5. Verse Ad Widget for Telegram Link
export const VerseAdWidget: React.FC<AdProps> = ({ onAdClick }) => {
  return (
    <div 
      id="verseAdWidget"
      className="bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group hover:border-indigo-500/50 active:scale-[0.99] transition-all shadow-xl"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-xl pointer-events-none"></div>
      <div>
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2.5 py-0.5 rounded-full font-bold tracking-wider uppercase border border-sky-500/20">
            Telegram Spotlight
          </span>
          <span className="text-[9px] text-indigo-400 uppercase font-mono tracking-wider font-extrabold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Simulated CPC
          </span>
        </div>
        
        <div className="flex items-center gap-3.5 my-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-sky-500/15 shrink-0">
            V
          </div>
          <div>
            <h4 className="text-slate-100 font-extrabold text-sm flex items-center gap-1.5 group-hover:text-white transition-colors">
              GetVerse Channel
              <ExternalLink className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">@GetVerse Communal Hub</p>
          </div>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed my-2.5">
          Join the prime developer resource community on Telegram. Access exclusive updates, Web3 guides, high-frequency dev insights, and open-source tools.
        </p>
      </div>

      <div className="mt-3 pt-1">
        <a
          href="https://t.me/GetVerse"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            // Log ad click to update simulated statistics and show toast
            onAdClick('telegram-verse', 'Verse Spot (t.me/GetVerse)', 0.50);
          }}
          className="w-full py-2.5 bg-gradient-to-r from-sky-400 to-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-sky-500/15 hover:brightness-110 hover:shadow-sky-500/25 transition-all active:scale-[0.98] block text-center uppercase tracking-wider cursor-pointer"
        >
          Join Verse Page
        </a>
      </div>
      
      <p className="text-[9px] text-slate-500 text-center mt-3 border-t border-slate-800/60 pt-2 font-mono">
        Adds $0.50 simulated CPC earnings on interaction
      </p>
    </div>
  );
};

// 6. Floating Telegram Verse Ad Widget (Centered High-Impact Modal Modal)
export const VerseAdFloatingWidget: React.FC<AdProps> = ({ onAdClick }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(true);
      setIsMinimized(false);
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, []);

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMinimized(true);
  };

  const handlePermanentlyClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  const handleMaximize = () => {
    setIsMinimized(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm pointer-events-auto cursor-pointer"
          />
        )}
      </AnimatePresence>

      <div className="relative pointer-events-auto">
        <AnimatePresence mode="wait">
          {isMinimized ? (
            <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
              <motion.button
                key="minimized-widget"
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                onClick={handleMaximize}
                className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-sky-400 to-indigo-600 border border-sky-400/30 text-white rounded-full shadow-2xl font-bold text-xs tracking-wider uppercase cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 animate-bounce" />
                Join Telegram
              </motion.button>
            </div>
          ) : (
            <motion.div
              key="expanded-widget"
              initial={{ scale: 0.9, opacity: 0, y: -40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-[450px] max-w-[90vw] bg-slate-900 border-2 border-sky-400/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
            >
              {/* background decorative light orb */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

              {/* Header / Badges */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full font-black tracking-wider uppercase border border-sky-500/20 flex items-center gap-1.5 animate-pulse">
                  <Send className="w-3.5 h-3.5" /> Featured Spotlight
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleClose}
                    className="text-slate-400 hover:text-white p-1.5 rounded-md hover:bg-slate-800 transition-colors cursor-pointer text-xs font-mono font-bold"
                    title="Minimize"
                  >
                    [-] Minimize
                  </button>
                  <button
                    onClick={handlePermanentlyClose}
                    className="text-slate-400 hover:text-red-400 p-1.5 rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Icon and Info */}
              <div className="flex items-center gap-4 my-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-400 via-sky-500 to-indigo-600 text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-sky-500/20 shrink-0 border border-sky-300/20">
                  V
                </div>
                <div>
                  <h4 className="text-slate-100 font-extrabold text-lg flex items-center gap-1.5 leading-tight">
                    t.me/GetVerse
                    <ExternalLink className="w-4 h-4 text-sky-400" />
                  </h4>
                  <p className="text-xs text-slate-400">Join the elite community of 3,400+ builders</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                Acquire elite-quality Web3 guides, custom Tailwind templates, production-grade boilerplate repositories, and high-frequency developer insights. Elevate your craft with open source tools curated by Verse.
              </p>

              {/* CTA Button */}
              <a
                href="https://t.me/GetVerse"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  onAdClick('telegram-verse-popup', 'Verse Spotlight Centered Pop-up', 1.50);
                }}
                className="w-full py-3.5 bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-600 text-white font-black text-sm rounded-xl shadow-xl shadow-sky-500/25 hover:brightness-110 hover:shadow-sky-500/40 hover:scale-[1.01] transition-all duration-200 block text-center uppercase tracking-widest cursor-pointer"
              >
                Join t.me/GetVerse Now
              </a>

              <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-800 font-mono text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active Sponsor Break
                </span>
                <span className="text-emerald-400 font-bold">+$1.50 simulated CPC eCPM bonus</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

