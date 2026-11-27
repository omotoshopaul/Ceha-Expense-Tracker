import { useState, useMemo, useEffect } from 'react';
import { useTransactions } from '../hooks/useTransactions.js';
import MonthNavigator from '../components/MonthNavigator.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import RecentPayments from '../components/RecentPayments.jsx';
import ExpenseChart from '../components/ExpenseChart.jsx';
import CategoryTiles from '../components/CategoryTiles.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { LedgerEmptyIcon, PlusIcon } from '../components/Icons.jsx';
import {
  compareYearMonth,
  formatLocalDateString,
  formatMonthYear,
  getCurrentYearMonth,
  getDateMonthKey,
  getDaysInMonth,
  getMonthKey,
  getNextMonth,
  getPreviousMonth,
  parseMonthKey,
} from '../utils/dates.js';

export default function Dashboard() {
  const { transactions, balance, addTransaction, loadSampleData } =
    useTransactions();

  const currentMonth = useMemo(() => getCurrentYearMonth(), []);
  const [selectedMonth, setSelectedMonth] = useState(() =>
    getCurrentYearMonth()
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Earliest month present in transaction data (or current month if none)
  const earliestMonth = useMemo(() => {
    if (transactions.length === 0) {
      return currentMonth;
    }

    let earliestKey = getMonthKey(currentMonth.year, currentMonth.monthIndex);
    for (const tx of transactions) {
      const txKey = getDateMonthKey(tx.date);
      if (txKey && txKey < earliestKey) {
        earliestKey = txKey;
      }
    }
    return parseMonthKey(earliestKey);
  }, [transactions, currentMonth]);

  // If data is cleared or earliest month moves forward, keep selectedMonth in bounds
  useEffect(() => {
    if (compareYearMonth(selectedMonth, earliestMonth) < 0) {
      setSelectedMonth(earliestMonth);
    } else if (compareYearMonth(selectedMonth, currentMonth) > 0) {
      setSelectedMonth(currentMonth);
    }
  }, [selectedMonth, earliestMonth, currentMonth]);

  const canGoPrev = compareYearMonth(selectedMonth, earliestMonth) > 0;
  const canGoNext = compareYearMonth(selectedMonth, currentMonth) < 0;
  const isCurrentMonth = compareYearMonth(selectedMonth, currentMonth) === 0;

  const selectedMonthKey = getMonthKey(
    selectedMonth.year,
    selectedMonth.monthIndex
  );
  const monthLabel = formatMonthYear(
    selectedMonth.year,
    selectedMonth.monthIndex
  );

  // Selected-month transactions sorted newest first
  const monthTransactions = useMemo(() => {
    return transactions
      .filter((tx) => getDateMonthKey(tx.date) === selectedMonthKey)
      .sort((a, b) => {
        if (a.date !== b.date) {
          return b.date.localeCompare(a.date);
        }
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }, [transactions, selectedMonthKey]);

  const monthlyIncome = useMemo(() => {
    return monthTransactions
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [monthTransactions]);

  const monthlyExpenses = useMemo(() => {
    return monthTransactions
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [monthTransactions]);

  const recentPayments = useMemo(
    () => monthTransactions.slice(0, 5),
    [monthTransactions]
  );

  // Continuous daily expense series for the selected month (missing days filled with 0)
  const dailyExpenseSeries = useMemo(() => {
    const totalsByDay = monthTransactions
      .filter((tx) => tx.type === 'expense')
      .reduce((acc, tx) => {
        const dayNum = Number(tx.date.slice(8, 10));
        acc[dayNum] = (acc[dayNum] || 0) + tx.amount;
        return acc;
      }, {});

    const daysInMonth = getDaysInMonth(
      selectedMonth.year,
      selectedMonth.monthIndex
    );

    const series = [];
    for (let day = 1; day <= daysInMonth; day += 1) {
      series.push({
        day: String(day),
        date: formatLocalDateString(
          selectedMonth.year,
          selectedMonth.monthIndex,
          day
        ),
        total: Math.round((totalsByDay[day] || 0) * 100) / 100,
      });
    }
    return series;
  }, [monthTransactions, selectedMonth.year, selectedMonth.monthIndex]);

  // Expense totals per category sorted highest first
  const categoryBreakdown = useMemo(() => {
    const grouped = monthTransactions
      .filter((tx) => tx.type === 'expense')
      .reduce((acc, tx) => {
        if (!acc[tx.category]) {
          acc[tx.category] = { category: tx.category, total: 0, count: 0 };
        }
        acc[tx.category].total += tx.amount;
        acc[tx.category].count += 1;
        return acc;
      }, {});

    return Object.values(grouped).sort((a, b) => b.total - a.total);
  }, [monthTransactions]);

  function handlePrevMonth() {
    if (!canGoPrev) return;
    setSelectedMonth((prev) => getPreviousMonth(prev.year, prev.monthIndex));
  }

  function handleNextMonth() {
    if (!canGoNext) return;
    setSelectedMonth((prev) => getNextMonth(prev.year, prev.monthIndex));
  }

  function handleResetToCurrentMonth() {
    setSelectedMonth(getCurrentYearMonth());
  }

  const hasAnyTransactions = transactions.length > 0;

  return (
    <div className="min-w-0">
      {!hasAnyTransactions ? (
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="min-w-0">
            <h1 className="text-[clamp(2.25rem,7vw,4rem)] leading-[0.98] tracking-[-0.04em] text-balance break-words">
              <span className="font-extrabold text-[#f5f5f5]">Expense</span>{' '}
              <span className="font-medium text-[#8f8f8f]">Tracker</span>
            </h1>
            <p className="mt-3 text-sm text-[#8f8f8f]">
              Track your Naira income, daily spending trends, and monthly categories in one place.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1c1c1c]/60 p-4 sm:p-8">
            <EmptyState
              icon={<LedgerEmptyIcon className="h-6 w-6" />}
              title="Welcome to your Expense Tracker"
              description="Start by logging your first transaction, or load sample Nigerian transactions across the last two months to explore the dashboard and charts."
              primaryAction={{
                label: 'Add your first transaction',
                onClick: () => setIsAddModalOpen(true),
              }}
              secondaryAction={{
                label: 'Load sample data',
                onClick: loadSampleData,
              }}
            />
          </div>
        </div>
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start xl:gap-8">
          {/* Left column: Hero, Month Navigator, Summary Cards, Recent Payments */}
          <div className="min-w-0 space-y-6">
            <div className="min-w-0 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h1 className="min-w-0 text-[clamp(2.15rem,6vw,3.65rem)] leading-[0.96] tracking-[-0.04em] break-words">
                  <span className="font-extrabold text-[#f5f5f5]">Expense</span>{' '}
                  <span className="font-medium text-[#8f8f8f]">Tracker</span>
                </h1>

                {/* Desktop & Tablet Add Transaction CTA */}
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(true)}
                  className="hidden min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#f5f5f5] px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] shadow-lg shadow-black/30 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white md:inline-flex whitespace-nowrap"
                >
                  <PlusIcon className="h-4 w-4 shrink-0" />
                  <span>Add Transaction</span>
                </button>
              </div>

              <MonthNavigator
                year={selectedMonth.year}
                monthIndex={selectedMonth.monthIndex}
                canGoPrev={canGoPrev}
                canGoNext={canGoNext}
                isCurrentMonth={isCurrentMonth}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                onResetToCurrentMonth={handleResetToCurrentMonth}
              />
            </div>

            <SummaryCards
              balance={balance}
              monthlyIncome={monthlyIncome}
              monthlyExpenses={monthlyExpenses}
              monthLabel={monthLabel}
            />

            <RecentPayments
              transactions={recentPayments}
              monthLabel={monthLabel}
            />
          </div>

          {/* Right column: Expenses Statistics Chart & Monthly Expenses Category Tiles */}
          <div className="min-w-0 space-y-6">
            <ExpenseChart
              data={dailyExpenseSeries}
              hasExpenses={monthlyExpenses > 0}
              monthLabel={monthLabel}
            />

            <CategoryTiles
              categories={categoryBreakdown}
              monthLabel={monthLabel}
            />
          </div>
        </div>
      )}

      {/* Mobile Floating Action Button above BottomNav */}
      <button
        type="button"
        onClick={() => setIsAddModalOpen(true)}
        aria-label="Add Transaction"
        className="fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#f5f5f5] px-5 py-3 text-sm font-semibold text-[#0a0a0a] shadow-xl shadow-black/60 transition-transform duration-150 active:scale-95 md:hidden whitespace-nowrap"
      >
        <PlusIcon className="h-4 w-4 shrink-0" />
        <span>Add Transaction</span>
      </button>

      <TransactionForm
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={addTransaction}
      />
    </div>
  );
}
