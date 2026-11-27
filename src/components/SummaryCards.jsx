import { ArrowDownIcon, ArrowUpIcon } from './Icons.jsx';
import {
  formatCurrency,
  formatSignedCurrency,
} from '../utils/formatCurrency.js';

export default function SummaryCards({
  balance,
  monthlyIncome,
  monthlyExpenses,
  monthLabel,
}) {
  const isNegativeBalance = balance < 0;
  const formattedBalance = isNegativeBalance
    ? `\u2212 ${formatCurrency(Math.abs(balance))}`
    : formatCurrency(balance);

  return (
    <section aria-label="Financial summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {/* All-time Balance */}
      <div className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c] p-5 transition-transform duration-150 hover:-translate-y-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#8f8f8f]">Balance</p>
          <span className="text-xs text-[#8f8f8f]">All time</span>
        </div>
        <p className="mt-3 break-words text-[clamp(1.35rem,2.2vw,1.75rem)] font-extrabold leading-tight tracking-tight text-[#f5f5f5] tabular-nums">
          {formattedBalance}
        </p>
      </div>

      {/* Selected month Income */}
      <div className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c] p-5 transition-transform duration-150 hover:-translate-y-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#8f8f8f]">Income</p>
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#6fbf8b]/30 bg-[#6fbf8b]/10 text-[#6fbf8b]"
            aria-hidden="true"
          >
            <ArrowUpIcon className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 break-words text-[clamp(1.15rem,1.8vw,1.45rem)] font-bold leading-tight tracking-tight text-[#6fbf8b] tabular-nums">
          {formatSignedCurrency(monthlyIncome, 'income')}
        </p>
        <p className="mt-1.5 truncate text-xs text-[#8f8f8f]">{monthLabel}</p>
      </div>

      {/* Selected month Expenses */}
      <div className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c] p-5 transition-transform duration-150 hover:-translate-y-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#8f8f8f]">Expenses</p>
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e07a73]/30 bg-[#e07a73]/10 text-[#e07a73]"
            aria-hidden="true"
          >
            <ArrowDownIcon className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 break-words text-[clamp(1.15rem,1.8vw,1.45rem)] font-bold leading-tight tracking-tight text-[#e07a73] tabular-nums">
          {formatSignedCurrency(monthlyExpenses, 'expense')}
        </p>
        <p className="mt-1.5 truncate text-xs text-[#8f8f8f]">{monthLabel}</p>
      </div>
    </section>
  );
}
