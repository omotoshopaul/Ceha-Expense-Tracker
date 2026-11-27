import {
  ArrowDownIcon,
  ArrowUpIcon,
  EditIcon,
  TrashIcon,
} from './Icons.jsx';
import { formatDisplayDate } from '../utils/dates.js';
import { formatSignedCurrency } from '../utils/formatCurrency.js';

export default function TransactionRow({ transaction, onEdit, onDelete }) {
  const isIncome = transaction.type === 'income';
  const amountColorClass = isIncome ? 'text-[#6fbf8b]' : 'text-[#e07a73]';
  const badgeColorClass = isIncome
    ? 'border-[#6fbf8b]/30 bg-[#6fbf8b]/10 text-[#6fbf8b]'
    : 'border-[#e07a73]/30 bg-[#e07a73]/10 text-[#e07a73]';

  return (
    <li className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c]/60 p-4 transition-colors duration-150 hover:bg-[#1c1c1c] md:rounded-none md:border-x-0 md:border-t-0 md:border-b md:border-white/10 md:bg-transparent md:px-5 md:py-4 md:last:border-b-0 md:hover:bg-white/[0.03]">
      {/* Mobile stacked card layout (<768px) */}
      <div className="flex flex-col gap-3 md:hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span
              className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${badgeColorClass}`}
              aria-hidden="true"
            >
              {isIncome ? (
                <ArrowUpIcon className="h-4 w-4" />
              ) : (
                <ArrowDownIcon className="h-4 w-4" />
              )}
            </span>
            <div className="min-w-0">
              <p className="break-words text-sm font-semibold text-[#f5f5f5]">
                {transaction.title}
              </p>
              <p className="mt-0.5 text-xs text-[#8f8f8f]">
                {formatDisplayDate(transaction.date)}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 text-right text-sm font-bold tabular-nums whitespace-nowrap ${amountColorClass}`}
          >
            {formatSignedCurrency(transaction.amount, transaction.type)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-[#141414] px-3 py-1 text-xs font-medium text-[#b5b5b5]">
            {transaction.category}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEdit(transaction)}
              aria-label={`Edit ${transaction.title}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#8f8f8f] transition-colors duration-150 hover:text-[#f5f5f5]"
            >
              <EditIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(transaction)}
              aria-label={`Delete ${transaction.title}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#8f8f8f] transition-colors duration-150 hover:text-[#f5f5f5]"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop table-like row layout (>=768px) */}
      <div className="hidden md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.2fr)_92px] md:items-center md:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${badgeColorClass}`}
            aria-hidden="true"
          >
            {isIncome ? (
              <ArrowUpIcon className="h-4 w-4" />
            ) : (
              <ArrowDownIcon className="h-4 w-4" />
            )}
          </span>
          <span className="min-w-0 break-words text-sm font-semibold text-[#f5f5f5]">
            {transaction.title}
          </span>
        </div>

        <div className="min-w-0">
          <span className="inline-flex max-w-full truncate rounded-full border border-white/10 bg-[#1c1c1c] px-3 py-1 text-xs font-medium text-[#c4c4c4]">
            {transaction.category}
          </span>
        </div>

        <div className="min-w-0 text-sm text-[#8f8f8f] tabular-nums">
          {formatDisplayDate(transaction.date)}
        </div>

        <div
          className={`min-w-0 text-right text-sm font-semibold tabular-nums whitespace-nowrap ${amountColorClass}`}
        >
          {formatSignedCurrency(transaction.amount, transaction.type)}
        </div>

        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => onEdit(transaction)}
            aria-label={`Edit ${transaction.title}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#8f8f8f] transition-colors duration-150 hover:bg-white/10 hover:text-[#f5f5f5]"
          >
            <EditIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(transaction)}
            aria-label={`Delete ${transaction.title}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#8f8f8f] transition-colors duration-150 hover:bg-white/10 hover:text-[#f5f5f5]"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
