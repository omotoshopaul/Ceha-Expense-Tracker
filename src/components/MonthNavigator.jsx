import { ChevronLeftIcon, ChevronRightIcon } from './Icons.jsx';
import { formatMonthYear } from '../utils/dates.js';

export default function MonthNavigator({
  year,
  monthIndex,
  canGoPrev,
  canGoNext,
  isCurrentMonth,
  onPrevMonth,
  onNextMonth,
  onResetToCurrentMonth,
}) {
  const monthLabel = formatMonthYear(year, monthIndex);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#1c1c1c] p-1">
        <button
          type="button"
          onClick={onPrevMonth}
          disabled={!canGoPrev}
          aria-label="Previous month"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>

        <span
          className="min-w-[132px] px-2 text-center text-sm font-semibold text-[#f5f5f5] whitespace-nowrap"
          aria-live="polite"
        >
          {monthLabel}
        </span>

        <button
          type="button"
          onClick={onNextMonth}
          disabled={!canGoNext}
          aria-label="Next month"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>

      {!isCurrentMonth && (
        <button
          type="button"
          onClick={onResetToCurrentMonth}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1c] px-4 py-2 text-xs font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
        >
          This month
        </button>
      )}
    </div>
  );
}
