import { Link } from 'react-router-dom';
import { ArrowDownIcon, ArrowUpIcon, LedgerEmptyIcon } from './Icons.jsx';
import EmptyState from './EmptyState.jsx';
import { formatDisplayDate } from '../utils/dates.js';
import { formatSignedCurrency } from '../utils/formatCurrency.js';

export default function RecentPayments({ transactions, monthLabel }) {
  return (
    <section
      aria-labelledby="recent-payments-heading"
      className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c]/50 p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="recent-payments-heading"
          className="text-base font-bold tracking-tight text-[#f5f5f5]"
        >
          Recent Payments
        </h2>
        <Link
          to="/transactions"
          className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-medium text-[#8f8f8f] transition-colors duration-150 hover:text-[#f5f5f5] whitespace-nowrap"
        >
          View all
        </Link>
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          compact
          icon={<LedgerEmptyIcon className="h-5 w-5" />}
          title={`No activity in ${monthLabel}`}
          description="Transactions recorded in this month will appear here."
        />
      ) : (
        <ul className="mt-3 divide-y divide-white/10">
          {transactions.map((tx) => {
            const isIncome = tx.type === 'income';
            return (
              <li
                key={tx.id}
                className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                      isIncome
                        ? 'border-[#6fbf8b]/30 bg-[#6fbf8b]/10 text-[#6fbf8b]'
                        : 'border-[#e07a73]/30 bg-[#e07a73]/10 text-[#e07a73]'
                    }`}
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
                      {tx.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#8f8f8f]">
                      {formatDisplayDate(tx.date)}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 text-right text-sm font-semibold tabular-nums whitespace-nowrap ${
                    isIncome ? 'text-[#6fbf8b]' : 'text-[#e07a73]'
                  }`}
                >
                  {formatSignedCurrency(tx.amount, tx.type)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
