import { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions.js';
import FilterBar from '../components/FilterBar.jsx';
import ExportButton from '../components/ExportButton.jsx';
import TransactionList from '../components/TransactionList.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import EmptyState from '../components/EmptyState.jsx';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  LedgerEmptyIcon,
  PlusIcon,
} from '../components/Icons.jsx';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '../utils/constants.js';
import { formatNetCurrency } from '../utils/formatCurrency.js';

const INITIAL_FILTERS = {
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
};

export default function Transactions() {
  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    loadSampleData,
    clearAllTransactions,
  } = useTransactions();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [isClearAllOpen, setIsClearAllOpen] = useState(false);

  const dateRangeError = useMemo(() => {
    if (filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo) {
      return 'The "From" date cannot be later than the "To" date.';
    }
    return '';
  }, [filters.dateFrom, filters.dateTo]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.type !== 'all') count += 1;
    if (filters.category !== 'all') count += 1;
    if (filters.dateFrom) count += 1;
    if (filters.dateTo) count += 1;
    return count;
  }, [filters]);

  const hasActiveFilters = activeFilterCount > 0;

  // Derived filtered and newest-first sorted transactions
  const filteredTransactions = useMemo(() => {
    if (dateRangeError) return [];

    return transactions
      .filter((tx) => {
        if (filters.type !== 'all' && tx.type !== filters.type) {
          return false;
        }
        if (filters.category !== 'all' && tx.category !== filters.category) {
          return false;
        }
        if (filters.dateFrom && tx.date < filters.dateFrom) {
          return false;
        }
        if (filters.dateTo && tx.date > filters.dateTo) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.date !== b.date) {
          return b.date.localeCompare(a.date);
        }
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }, [transactions, filters, dateRangeError]);

  const filteredNetTotal = useMemo(() => {
    return filteredTransactions.reduce((sum, tx) => {
      return tx.type === 'income' ? sum + tx.amount : sum - tx.amount;
    }, 0);
  }, [filteredTransactions]);

  function handleChangeType(nextType) {
    setFilters((prev) => {
      let nextCategory = prev.category;
      if (nextCategory !== 'all') {
        if (
          nextType === 'income' &&
          !INCOME_CATEGORIES.includes(nextCategory)
        ) {
          nextCategory = 'all';
        } else if (
          nextType === 'expense' &&
          !EXPENSE_CATEGORIES.includes(nextCategory)
        ) {
          nextCategory = 'all';
        }
      }
      return { ...prev, type: nextType, category: nextCategory };
    });
  }

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
  }

  function handleOpenAddModal() {
    setEditingTransaction(null);
    setIsFormOpen(true);
  }

  function handleOpenEditModal(transaction) {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingTransaction(null);
  }

  function handleFormSubmit(formData) {
    if (editingTransaction) {
      updateTransaction(editingTransaction, formData);
    } else {
      addTransaction(formData);
    }
  }

  function handleConfirmDelete() {
    if (transactionToDelete) {
      deleteTransaction(transactionToDelete.id);
      setTransactionToDelete(null);
    }
  }

  function handleConfirmClearAll() {
    clearAllTransactions();
    setFilters(INITIAL_FILTERS);
    setIsClearAllOpen(false);
  }

  const netToneClass =
    filteredNetTotal > 0
      ? 'text-[#6fbf8b]'
      : filteredNetTotal < 0
        ? 'text-[#e07a73]'
        : 'text-[#f5f5f5]';

  return (
    <div className="min-w-0 space-y-6">
      {/* Header row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[clamp(1.85rem,5vw,2.75rem)] font-extrabold leading-tight tracking-[-0.03em] text-[#f5f5f5]">
            Transactions
          </h1>
          <p className="mt-1 text-sm text-[#8f8f8f]">
            Filter, edit, and export your full transaction history.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
          >
            <PlusIcon className="h-4 w-4 shrink-0" />
            <span>Add Transaction</span>
          </button>

          <ExportButton
            transactions={filteredTransactions}
            dateFrom={filters.dateFrom}
            dateTo={filters.dateTo}
            disabled={Boolean(dateRangeError)}
          />
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        filters={filters}
        onChangeType={handleChangeType}
        onChangeCategory={(category) =>
          setFilters((prev) => ({ ...prev, category }))
        }
        onChangeDateFrom={(dateFrom) =>
          setFilters((prev) => ({ ...prev, dateFrom }))
        }
        onChangeDateTo={(dateTo) => setFilters((prev) => ({ ...prev, dateTo }))}
        onReset={handleResetFilters}
        dateRangeError={dateRangeError}
        hasActiveFilters={hasActiveFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Result count and net total summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-sm text-[#8f8f8f] tabular-nums">
          Showing{' '}
          <span className="font-semibold text-[#f5f5f5]">
            {filteredTransactions.length}
          </span>{' '}
          {filteredTransactions.length === 1 ? 'transaction' : 'transactions'}
        </p>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-[#8f8f8f]">Net total</span>
          <span
            className={`inline-flex items-center gap-1 font-bold tabular-nums ${netToneClass}`}
          >
            {filteredNetTotal > 0 && (
              <ArrowUpIcon className="h-3.5 w-3.5 shrink-0" />
            )}
            {filteredNetTotal < 0 && (
              <ArrowDownIcon className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{formatNetCurrency(filteredNetTotal)}</span>
          </span>
        </div>
      </div>

      {/* List or Empty States */}
      {transactions.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#1c1c1c]/40">
          <EmptyState
            icon={<LedgerEmptyIcon className="h-6 w-6" />}
            title="No transactions yet"
            description="Record your income or expenses to start building your transaction history."
            primaryAction={{
              label: 'Add Transaction',
              onClick: handleOpenAddModal,
            }}
            secondaryAction={{
              label: 'Load sample data',
              onClick: loadSampleData,
            }}
          />
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#1c1c1c]/40">
          <EmptyState
            icon={<LedgerEmptyIcon className="h-6 w-6" />}
            title="No results match your filters"
            description={
              dateRangeError
                ? 'Adjust your date range so the start date comes before the end date.'
                : 'Try adjusting or resetting your filters to see more transactions.'
            }
            primaryAction={{
              label: 'Reset filters',
              onClick: handleResetFilters,
            }}
          />
        </div>
      ) : (
        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleOpenEditModal}
          onDelete={(tx) => setTransactionToDelete(tx)}
        />
      )}

      {/* Clear all data button */}
      {transactions.length > 0 && (
        <div className="flex justify-center pt-4 sm:justify-end">
          <button
            type="button"
            onClick={() => setIsClearAllOpen(true)}
            className="inline-flex min-h-11 items-center rounded-full px-4 text-xs font-medium text-[#8f8f8f] transition-colors duration-150 hover:text-[#f5f5f5]"
          >
            Clear all data
          </button>
        </div>
      )}

      {/* Add / Edit Modal or Bottom Sheet */}
      <TransactionForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        initialTransaction={editingTransaction}
      />

      {/* Delete Single Transaction Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(transactionToDelete)}
        onClose={() => setTransactionToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete transaction?"
        message={
          transactionToDelete
            ? `Are you sure you want to permanently remove "${transactionToDelete.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />

      {/* Clear All Data Confirmation */}
      <ConfirmDialog
        isOpen={isClearAllOpen}
        onClose={() => setIsClearAllOpen(false)}
        onConfirm={handleConfirmClearAll}
        title="Clear all data?"
        message="This will permanently delete every saved transaction from this browser. This action cannot be undone."
        confirmLabel="Clear all"
        cancelLabel="Cancel"
      />
    </div>
  );
}
