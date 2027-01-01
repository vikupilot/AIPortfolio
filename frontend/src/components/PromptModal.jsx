import React, { useEffect, useState } from 'react';
import { Check, Copy, Eye, EyeOff, Terminal, X } from 'lucide-react';

/**
 * Clean, accessible modal displaying a copyable prompt inside the Report action.
 * Configured via `entry.reportPrompt` in content-library.json.
 */
const PromptModal = ({ promptData, entryTitle, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showDecoded, setShowDecoded] = useState(false);

  const normalized =
    typeof promptData === 'string'
      ? { title: entryTitle || 'Copy Prompt', text: promptData }
      : promptData || {};

  const promptText = normalized.text || '';

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(promptText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = promptText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111827] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-stone-200 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-400/25 dark:text-indigo-400 shrink-0">
              <Terminal size={18} aria-hidden="true" />
            </div>
            <div>
              <h3
                id="prompt-modal-title"
                className="font-display text-lg font-bold text-zinc-900 dark:text-slate-50 leading-snug"
              >
                {normalized.title || entryTitle || 'Copy Prompt'}
              </h3>
              {normalized.subtitle && (
                <p className="text-sm text-stone-600 dark:text-slate-400 mt-0.5">
                  {normalized.subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-500 hover:text-zinc-900 hover:bg-stone-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Close prompt modal"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Prompt Code Block */}
        <div className="p-6 space-y-4">
          <div className="relative rounded-xl border border-stone-200 bg-stone-50 dark:border-slate-800 dark:bg-slate-950 p-4">
            <pre className="font-mono text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-indigo-200 whitespace-pre-wrap break-words select-all">
              {promptText}
            </pre>
          </div>

          {/* Optional Decoded Reveal Toggle */}
          {normalized.decodedNote && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowDecoded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {showDecoded ? <EyeOff size={13} aria-hidden="true" /> : <Eye size={13} aria-hidden="true" />}
                <span>{showDecoded ? 'Hide decoded text' : 'Reveal decoded text'}</span>
              </button>

              {showDecoded && (
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200 leading-relaxed">
                  {normalized.decodedNote}
                </p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost !py-2">
              Close
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                copied
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400'
              }`}
            >
              {copied ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptModal;
