import React, { useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { formatDisplayDate } from '../utils/urls';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const parseIsoParts = (iso) => {
  if (!iso || typeof iso !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]) - 1, // 0-indexed
    day: Number(match[3]),
  };
};

const pad2 = (n) => String(n).padStart(2, '0');

const ContentCalendar = ({ entries, selectedDate, onSelectDate }) => {
  // Group entries by ISO date (YYYY-MM-DD)
  const entriesByDate = useMemo(() => {
    const map = {};
    entries.forEach((entry) => {
      if (entry.publishedDate) {
        const key = entry.publishedDate.trim();
        if (!map[key]) map[key] = [];
        map[key].push(entry);
      }
    });
    return map;
  }, [entries]);

  // Open on the month of the most recent published entry
  const initialMonth = useMemo(() => {
    const latest = entries.find((e) => parseIsoParts(e.publishedDate));
    const parts = latest ? parseIsoParts(latest.publishedDate) : null;
    if (parts) return { year: parts.year, month: parts.month };
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }, [entries]);

  const [viewMonth, setViewMonth] = useState(initialMonth);

  const monthLabel = useMemo(() => {
    const d = new Date(viewMonth.year, viewMonth.month, 1);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [viewMonth]);

  const calendarCells = useMemo(() => {
    const firstDayIndex = new Date(viewMonth.year, viewMonth.month, 1).getDay();
    const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDayIndex; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${viewMonth.year}-${pad2(viewMonth.month + 1)}-${pad2(day)}`;
      cells.push({
        day,
        iso,
        posts: entriesByDate[iso] || [],
      });
    }
    return cells;
  }, [viewMonth, entriesByDate]);

  const monthPostCount = useMemo(
    () => calendarCells.reduce((sum, cell) => sum + (cell ? cell.posts.length : 0), 0),
    [calendarCells]
  );

  const shiftMonth = (delta) => {
    setViewMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  return (
    <div className="surface-card p-5 sm:p-6 mb-8">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 dark:bg-emerald-500/10 dark:border-emerald-400/25 dark:text-emerald-400 shrink-0">
            <CalendarDays size={18} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-slate-50 leading-tight">
              Content Calendar
            </h3>
            <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
              Tap any green-tick date to view that day&apos;s post · {monthPostCount}{' '}
              {monthPostCount === 1 ? 'post' : 'posts'} in {monthLabel.split(' ')[0]}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedDate && (
            <button
              type="button"
              onClick={() => onSelectDate('')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30 transition-colors"
            >
              <span>{formatDisplayDate(selectedDate)}</span>
              <X size={13} aria-hidden="true" />
            </button>
          )}

          <div className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-50 p-0.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="p-1.5 rounded-lg text-stone-600 hover:text-zinc-900 hover:bg-white dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <span className="px-2.5 text-xs font-mono font-semibold text-zinc-800 dark:text-slate-200 min-w-[116px] text-center">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              className="p-1.5 rounded-lg text-stone-600 hover:text-zinc-900 hover:bg-white dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
              aria-label="Next month"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1.5 mb-2 text-center">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-[11px] font-mono font-medium uppercase tracking-wider text-stone-400 dark:text-slate-500 py-1"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-1.5">
        {calendarCells.map((cell, index) => {
          if (!cell) {
            return <div key={`empty-${index}`} className="h-11 sm:h-12" aria-hidden="true" />;
          }

          const hasPost = cell.posts.length > 0;
          const isSelected = selectedDate === cell.iso;

          if (!hasPost) {
            return (
              <div
                key={cell.iso}
                className="h-11 sm:h-12 rounded-xl flex items-center justify-center text-xs sm:text-sm font-mono text-stone-400 dark:text-slate-600 select-none"
              >
                {cell.day}
              </div>
            );
          }

          const firstTitle = cell.posts[0]?.title || 'View post';

          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => onSelectDate(isSelected ? '' : cell.iso)}
              title={`${formatDisplayDate(cell.iso)}: ${firstTitle}`}
              aria-pressed={isSelected}
              aria-label={`View content published on ${formatDisplayDate(cell.iso)}: ${firstTitle}`}
              className={`relative h-11 sm:h-12 rounded-xl flex flex-col items-center justify-center text-xs sm:text-sm font-mono font-semibold border transition-all ${
                isSelected
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.03]'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100 hover:border-emerald-400 dark:bg-emerald-500/15 dark:border-emerald-400/40 dark:text-emerald-300 dark:hover:bg-emerald-500/25'
              }`}
            >
              <span>{cell.day}</span>
              <span
                className={`absolute top-1 right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                  isSelected
                    ? 'bg-white text-emerald-600'
                    : 'bg-emerald-500 text-white'
                }`}
                aria-hidden="true"
              >
                <Check size={9} strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle legend */}
      <div className="mt-4 pt-3 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center">
            <Check size={10} strokeWidth={3} aria-hidden="true" />
          </span>
          <span>Published content — click date to open</span>
        </span>

        {selectedDate && (
          <button
            type="button"
            onClick={() => onSelectDate('')}
            className="font-mono text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Show all dates
          </button>
        )}
      </div>
    </div>
  );
};

export default ContentCalendar;
