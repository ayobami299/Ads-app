import React, { useState } from 'react';
import { SAMPLE_JSONS } from '../data.ts';
import { RefreshCw, Code, Sparkles, Check, Copy, AlertCircle } from 'lucide-react';

interface JsonBeautifierProps {
  onTriggerFormatWithInterstitial: (jsonText: string, callback: (formattedText: string) => void) => void;
  addToast: (message: string, type: 'success' | 'info' | 'reward', amount?: number) => void;
}

export const JsonBeautifier: React.FC<JsonBeautifierProps> = ({
  onTriggerFormatWithInterstitial,
  addToast,
}) => {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const loadSample = () => {
    const idx = Math.floor(Math.random() * SAMPLE_JSONS.length);
    setJsonInput(SAMPLE_JSONS[idx]);
    setJsonError(null);
    addToast('Loaded utility JSON sample', 'info');
  };

  const handleCopy = async () => {
    if (!jsonInput) return;
    try {
      await navigator.clipboard.writeText(jsonInput);
      setCopied(true);
      addToast('Formatted JSON copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      addToast('Failed to copy text.', 'info');
    }
  };

  const handleFormatClick = () => {
    if (!jsonInput.trim()) {
      addToast('Please paste an unformatted JSON string first.', 'info');
      return;
    }

    setJsonError(null);

    // Call the application level handler which triggers the Interstitial ad overlay,
    // logs impressions/clicks, and executes the formatting callback.
    onTriggerFormatWithInterstitial(jsonInput, (processedText) => {
      setJsonInput(processedText);
    });
  };

  const handleMinimize = () => {
    if (!jsonInput.trim()) return;
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed));
      setJsonError(null);
      addToast('Minified JSON string successfully', 'success');
    } catch (err: any) {
      setJsonError(`Invalid JSON Schema: ${err.message}`);
      addToast('Failed to minify due to schema syntax error', 'info');
    }
  };

  return (
    <section id="jsonBeautifier" className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <button
          id="sampleJsonBtn"
          onClick={loadSample}
          className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 hover:bg-emerald-500/25 px-2.5 py-1 rounded transition-colors cursor-pointer"
        >
          Load Mock JSON
        </button>
        {jsonInput && (
          <button
            id="minifyJsonBtn"
            onClick={handleMinimize}
            className="text-[10px] text-slate-400 font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 px-2.5 py-1 rounded transition-colors cursor-pointer"
            title="Compact JSON on single line"
          >
            Compact/Minify
          </button>
        )}
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-slate-400 uppercase text-xs tracking-widest">
          #02 • JSON Formatter & Validator
        </h2>
        <div className="flex gap-2 mr-28 sm:mr-32">
          <div className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-500 font-black font-mono">
            AD_INTERSTITIAL_ON
          </div>
        </div>
      </div>

      <div className="relative mb-3">
        <textarea
          id="jsonInput"
          rows={6}
          className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 placeholder-slate-600 focus:outline-none focus:border-blue-500 leading-relaxed transition-all pr-12 resize-y"
          placeholder='{"ugly": "json", "data":   true, "deep": {"nested": "value"}}'
          value={jsonInput}
          onChange={(e) => {
            setJsonInput(e.target.value);
            if (jsonError) setJsonError(null);
          }}
        />
        {jsonInput && (
          <button
            id="copyJsonBtn"
            onClick={handleCopy}
            className="absolute right-3.5 top-3.5 p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
            title="Copy current code"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        )}
      </div>

      {jsonError && (
        <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 text-xs font-mono flex items-start gap-2 animate-fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Parsing Exception: </span>
            <span>{jsonError}</span>
          </div>
        </div>
      )}

      <button
        id="formatJsonBtn"
        onClick={handleFormatClick}
        className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-extrabold text-sm shadow-xl shadow-blue-600/10 hover:shadow-blue-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-blue-200 animate-pulse" />
        Format & Validate Schema
      </button>

      <span className="text-[10px] text-slate-500 block text-center mt-2.5 italic">
        💡 Note: Formatting triggers a 3s interstitial sponsorship view supporting our global developer services.
      </span>
    </section>
  );
};
