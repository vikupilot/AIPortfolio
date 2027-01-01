import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Eye, EyeOff, Terminal, X } from 'lucide-react';

/**
 * Mobile- & in-app-browser-friendly modal displaying a copyable prompt.
 * - Uses dynamic viewport height (`max-h-[90dvh]`) with sticky header/footer so
 *   the Copy Prompt button is ALWAYS reachable on phones & Instagram WebView.
 * - Falls back from Clipboard API to execCommand('copy') and inline manual
 *   selection hint when an in-app browser blocks programmatic clipboard writes.
 */
const PromptModal = ({ promptData, entryTitle, onClose }) => {
  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'manual'
  const [showDecoded, setShowDecoded] = useState(false);
  const textAreaRef = useRef(null);
  const preRef = useRef(null);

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

  const fallbackExecCopy = () => {
    const textarea = textAreaRef.current;
    if (!textarea) return false;
    try {
      const prevScroll = window.scrollY;
      textarea.focus({ preventScroll: true });
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      const ok = document.execCommand('copy');
      textarea.blur();
      window.scrollTo(0, prevScroll);
      return Boolean(ok);
    } catch {
      return false;
    }
  };

  const selectVisiblePrompt = () => {
    const el = preRef.current;
    if (!el || typeof window === 'undefined' || !window.getSelection) return;
    try {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch {
      // Ignore selection errors
    }
  };

  const handleCopy = async () => {
    let copiedOk = false;

    // 1. Try modern async Clipboard API
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(promptText);
        copiedOk = true;
      } catch {
        copiedOk = false;
      }
    }

    // 2. Always fall back to execCommand for Instagram/Facebook/iOS WebViews
    if (!copiedOk) {
      copiedOk = fallbackExecCopy();
    }

    if (copiedOk) {
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2200);
    } else {
      // 3. Final fallback: highlight the prompt text so user can tap Copy directly
      selectVisiblePrompt();
      setCopyState('manual');
    }
  };

  const modalMarkup = (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-zinc-950/65 backdrop-blur-sm overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      {/* Hidden 16px readonly textarea for reliable iOS / Instagram WebView copy fallback */}
      <textarea
        ref={textAreaRef}
        readOnly
        value={promptText}
        aria-hidden="true"
        tabIndex={-1}
        style={{
          position: 'fixed',
          top: '-9999px',
          left: '-9999px',
          fontSize: '16px',
          opacity: 0,
        }}
      />

      <div
        className="w-full sm:max-w-2xl max-h-[88vh] sm:max-h-[86vh] flex flex-col rounded-t-3xl sm:rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111827] overflow-hidden"
        style={{ maxHeight: '88dvh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0" aria-hidden="true">
          <div className="w-10 h-1 rounded-full bg-stone-300 dark:bg-slate-600" />
        </div>

        {/* Sticky Header */}
        <div className="shrink-0 flex items-start justify-between gap-3 px-5 sm:px-6 py-4 border-b border-stone-200 dark:border-slate-800">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 dark:bg-indigo-500/15 dark:border-indigo-400/25 dark:text-indigo-400 shrink-0">
              <Terminal size={17} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3
                id="prompt-modal-title"
                className="font-display text-base sm:text-lg font-bold text-zinc-900 dark:text-slate-50 leading-snug"
              >
                {normalized.title || entryTitle || 'Copy Prompt'}
              </h3>
              {normalized.subtitle && (
                <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 mt-0.5 leading-snug">
                  {normalized.subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-1 rounded-lg text-stone-500 hover:text-zinc-900 hover:bg-stone-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Close prompt modal"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-6 py-4 space-y-4"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="rounded-xl border border-stone-200 bg-stone-50 dark:border-slate-800 dark:bg-slate-950 p-4">
            <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-stone-200/80 dark:border-slate-800">
              <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-slate-400">
                Morse Code Prompt
              </span>
              <button
                type="button"
                onClick={selectVisiblePrompt}
                className="text-[11px] font-mono text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Select all
              </button>
            </div>
            <pre
              ref={preRef}
              className="font-mono text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-indigo-200 whitespace-pre-wrap break-words select-text"
            >
              {promptText}
            </pre>
          </div>

          {copyState === 'manual' && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
              Your browser blocked auto-copy. The prompt is highlighted above — tap <strong>Copy</strong> on the popup menu, or open this site in Chrome / Safari.
            </div>
          )}

          {normalized.decodedNote && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowDecoded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {showDecoded ? (
                  <EyeOff size={13} aria-hidden="true" />
                ) : (
                  <Eye size={13} aria-hidden="true" />
                )}
                <span>{showDecoded ? 'Hide decoded text' : 'Reveal decoded text'}</span>
              </button>

              {showDecoded && (
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200 leading-relaxed">
                  {normalized.decodedNote}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer — Copy Prompt button ALWAYS visible without scrolling */}
        <div
          className="shrink-0 flex items-center justify-end gap-2.5 px-5 sm:px-6 py-3.5 border-t border-stone-200 bg-white/95 dark:border-slate-800 dark:bg-[#111827]/95"
          style={{ paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom))' }}
        >
          <button type="button" onClick={onClose} className="btn-ghost !py-2.5">
            Close
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              copyState === 'copied'
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400'
            }`}
          >
            {copyState === 'copied' ? (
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
  );

  if (typeof document === 'undefined') return modalMarkup;
  return createPortal(modalMarkup, document.body);
};

export default PromptModal;
