import React, { useState, useRef } from 'react';
import { SAMPLE_TEXTS } from '../data.ts';
import { Copy, Check, FileText, Trash2, ArrowUpDown, RefreshCw, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface TextConverterProps {
  onActivityLog: (activityName: string, adImpressionValue: number) => void;
  addToast: (message: string, type: 'success' | 'info' | 'reward', amount?: number) => void;
}

export const TextConverter: React.FC<TextConverterProps> = ({
  onActivityLog,
  addToast,
}) => {
  const [text, setText] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lineCount = text.trim() ? text.split('\n').length : 0;

  const handleCopy = async () => {
    if (!text) {
      addToast('Enter some text first!', 'info');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      addToast('Copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      addToast('Could not copy automatically.', 'info');
    }
  };

  const handleClear = () => {
    setText('');
    addToast('Text cleared', 'info');
  };

  const loadSample = () => {
    const idx = Math.floor(Math.random() * SAMPLE_TEXTS.length);
    setText(SAMPLE_TEXTS[idx]);
    addToast('Loaded utility sample', 'info');
    onActivityLog('Loaded Sample Text', 1);
  };

  const convertText = (style: string) => {
    if (!text.trim()) {
      addToast('Please enter text in the Tool box first!', 'info');
      return;
    }

    let result = text;
    switch (style) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'slug':
        result = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '');
        break;
      case 'camel':
        result = text
          .toLowerCase()
          .replace(/[^a-zA-Z0-0]+(.)/g, (_, chr) => chr.toUpperCase())
          .replace(/^[A-Z]/, (chr) => chr.toLowerCase());
        break;
      case 'snake':
        result = text
          .toLowerCase()
          .replace(/\s+/g, '_')
          .replace(/[^a-z0-9_]+/g, '');
        break;
      case 'pascal':
        result = text
          .toLowerCase()
          .replace(/[^a-zA-Z0-0]+(.)/g, (_, chr) => chr.toUpperCase())
          .replace(/^[a-z]/, (chr) => chr.toUpperCase());
        break;
      case 'base64-encode':
        try {
          result = btoa(unescape(encodeURIComponent(text)));
        } catch (e) {
          addToast('Error encoding UTF8 to Base64', 'info');
          return;
        }
        break;
      case 'base64-decode':
        try {
          result = decodeURIComponent(escape(atob(text)));
        } catch (e) {
          addToast('Invalid Base64 string for decoding', 'info');
          return;
        }
        break;
      case 'url-encode':
        result = encodeURIComponent(text);
        break;
      case 'url-decode':
        try {
          result = decodeURIComponent(text);
        } catch (e) {
          addToast('Malformed URL query for decoding', 'info');
          return;
        }
        break;
      default:
        break;
    }

    setText(result);
    // Interaction causes natural dynamic ad reload cycle (+2 impressions as requested)
    onActivityLog(`Case Conversion (${style.toUpperCase()})`, 2);
    addToast(`Successfully formatted text to ${style}`, 'success');
  };

  return (
    <section id="textConverter" className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <button
          id="sampleTextBtn"
          onClick={loadSample}
          className="text-[10px] text-blue-400 font-semibold bg-blue-500/10 hover:bg-blue-500/25 px-2.5 py-1 rounded transition-colors cursor-pointer"
        >
          Insert Random Sample
        </button>
        <span className="text-[10px] text-slate-600 font-mono">CLIENT_SIDE_ENV</span>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <h2 className="font-bold text-slate-400 uppercase text-xs tracking-widest">
          #01 • Universal Text Converter
        </h2>
      </div>

      {/* Editor Frame */}
      <div className="relative mb-3">
        <textarea
          id="textInput"
          ref={textareaRef}
          rows={5}
          className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-300 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono text-sm leading-relaxed transition-all pr-12"
          placeholder="Type, paste, or drag your raw developer text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {text && (
          <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
            <button
              id="clearTextBtn"
              onClick={handleClear}
              className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
              title="Clear text"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              id="copyTextBtn"
              onClick={handleCopy}
              className={`p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer`}
              title="Copy formatted text"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>

      {/* Real-time stats indicators */}
      <div className="flex flex-wrap gap-4 text-[10px] font-mono text-slate-400 mb-4 bg-slate-900/50 px-3.5 py-2 rounded-lg border border-slate-800/60">
        <div className="flex items-center gap-1">
          <span className="text-slate-600">Chars:</span>
          <span className="text-slate-300 font-bold">{charCount}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-slate-600">Words:</span>
          <span className="text-slate-300 font-bold">{wordCount}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-slate-600">Lines:</span>
          <span className="text-slate-300 font-bold">{lineCount}</span>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span className="text-[9px] text-slate-500 uppercase font-black">Ready</span>
        </div>
      </div>

      {/* Button Toolset */}
      <div>
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-2">Core Conversions</span>
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            id="convertUpperBtn"
            onClick={() => convertText('upper')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer hover:text-white"
          >
            UPPERCASE
          </button>
          <button
            id="convertLowerBtn"
            onClick={() => convertText('lower')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer hover:text-white"
          >
            lowercase
          </button>
          <button
            id="convertSlugBtn"
            onClick={() => convertText('slug')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer hover:text-white"
          >
            slug-case-format
          </button>
          <button
            id="convertSnakeBtn"
            onClick={() => convertText('snake')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer hover:text-white"
          >
            snake_case
          </button>
          <button
            id="convertCamelBtn"
            onClick={() => convertText('camel')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer hover:text-white"
          >
            camelCase
          </button>
          <button
            id="convertPascalBtn"
            onClick={() => convertText('pascal')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer hover:text-white"
          >
            PascalCase
          </button>
        </div>

        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-2">Encoding & URL Parameters</span>
        <div className="flex flex-wrap gap-2">
          <button
            id="encodeBase64Btn"
            onClick={() => convertText('base64-encode')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-blue-400 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            title="UTF8 Base64 String Encoding"
          >
            Base64 Encode
          </button>
          <button
            id="decodeBase64Btn"
            onClick={() => convertText('base64-decode')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-blue-400 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            title="Base64 String Decoding"
          >
            Base64 Decode
          </button>
          <button
            id="encodeUrlBtn"
            onClick={() => convertText('url-encode')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-indigo-400 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            URL Encode
          </button>
          <button
            id="decodeUrlBtn"
            onClick={() => convertText('url-decode')}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-indigo-400 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            URL Decode
          </button>
        </div>
      </div>
    </section>
  );
};
