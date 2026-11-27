import { LedgerEmptyIcon } from './Icons.jsx';
import EmptyState from './EmptyState.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function CategoryTiles({ categories, monthLabel }) {
  return (
    <section
      aria-labelledby="monthly-expenses-heading"
      className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c]/50 p-5 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h2
            id="monthly-expenses-heading"
            className="text-base font-bold tracking-tight text-[#f5f5f5]"
          >
            Monthly Expenses
          </h2>
          <p className="mt-0.5 text-xs text-[#8f8f8f]">
            Spending by category in {monthLabel}
          </p>
        </div>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          compact
          icon={<LedgerEmptyIcon className="h-5 w-5" />}
          title="No category spending yet"
          description={`Expense totals by category for ${monthLabel} will appear here.`}
        />
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {categories.map((item) => (
            <div
              key={item.category}
              className="min-w-0 rounded-2xl border border-white/10 bg-[#141414]/80 p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-white/20"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-xs font-medium text-[#8f8f8f]">
                  {item.category}
                </p>
                <span className="shrink-0 text-xs text-[#8f8f8f] tabular-nums">
                  {item.count} {item.count === 1 ? 'item' : 'items'}
                </span>
              </div>
              <p className="mt-2 break-words text-base font-bold tracking-tight text-[#f5f5f5] tabular-nums">
                {formatCurrency(item.total)}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
