import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChartEmptyIcon } from './Icons.jsx';
import EmptyState from './EmptyState.jsx';
import {
  formatCompactAxisValue,
  formatCurrency,
} from '../utils/formatCurrency.js';
import { formatShortDate } from '../utils/dates.js';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0].payload;
  return (
    <div className="rounded-2xl border border-white/15 bg-[#141414]/95 px-3.5 py-2.5 shadow-xl shadow-black/60 backdrop-blur-xs">
      <p className="text-xs font-medium text-[#8f8f8f]">
        {formatShortDate(point.date)}
      </p>
      <p className="mt-1 text-sm font-bold text-[#f5f5f5] tabular-nums">
        {formatCurrency(point.total)}
      </p>
    </div>
  );
}

export default function ExpenseChart({ data, hasExpenses, monthLabel }) {
  return (
    <section
      aria-labelledby="expenses-statistics-heading"
      className="min-w-0 rounded-3xl border border-white/10 bg-[#1c1c1c]/50 p-5 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h2
            id="expenses-statistics-heading"
            className="text-base font-bold tracking-tight text-[#f5f5f5]"
          >
            Expenses Statistics
          </h2>
          <p className="mt-0.5 text-xs text-[#8f8f8f]">
            Daily spending for {monthLabel}
          </p>
        </div>
      </div>

      {!hasExpenses ? (
        <div className="mt-4 flex h-[260px] items-center justify-center">
          <EmptyState
            compact
            icon={<ChartEmptyIcon className="h-5 w-5" />}
            title="No expenses recorded"
            description={`Daily spending trends for ${monthLabel} will plot here once you add an expense.`}
          />
        </div>
      ) : (
        <div className="mt-5 h-[260px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="expenseAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f5f5f5" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#f5f5f5" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="rgba(255, 255, 255, 0.07)"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8f8f8f', fontSize: 11 }}
                interval="preserveStartEnd"
                minTickGap={22}
                dy={8}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8f8f8f', fontSize: 11 }}
                tickFormatter={formatCompactAxisValue}
                width={52}
                allowDecimals={false}
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  stroke: 'rgba(255, 255, 255, 0.2)',
                  strokeWidth: 1,
                }}
              />

              <Area
                type="monotone"
                dataKey="total"
                stroke="#f5f5f5"
                strokeWidth={2}
                fill="url(#expenseAreaFill)"
                activeDot={{
                  r: 5,
                  fill: '#f5f5f5',
                  stroke: '#141414',
                  strokeWidth: 2,
                }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
