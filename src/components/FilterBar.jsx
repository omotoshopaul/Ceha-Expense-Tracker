import { useState } from 'react';
import { FilterIcon } from './Icons.jsx';
import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '../utils/constants.js';

const TYPE_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

export default function FilterBar({
  filters,
  onChangeType,
  onChangeCategory,
  onChangeDateFrom,
  onChangeDateTo,
  onReset,
  dateRangeError,
  hasActiveFilters,
  activeFilterCount,
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const categoryOptions =
    filters.type === 'income'
      ? INCOME_CATEGORIES
      : filters.type === 'expense'
        ? EXPENSE_CATEGORIES
        : ALL_CATEGORIES;

  return (
    <section
      aria-label="Transaction filters"
      className="rounded-3xl border border-white/10 bg-[#1c1c1c]/50 p-4 sm:p-5"
    >
      {/* Mobile collapsible header */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          aria-controls="transaction-filters-panel"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-sm font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
        >
          <FilterIcon className="h-4 w-4" />
          <span>
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-medium text-[#8f8f8f] transition-colors duration-150 hover:text-[#f5f5f5] whitespace-nowrap"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Filter controls */}
      <div
        id="transaction-filters-panel"
        className={`${
          mobileExpanded ? 'mt-4 block' : 'hidden'
        } md:mt-0 md:block`}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-end">
          {/* Type segmented control */}
          <div className="min-w-0">
            <span className="mb-2 block text-xs font-medium text-[#8f8f8f]">
              Type
            </span>
            <div
              role="group"
              aria-label="Filter by transaction type"
              className="grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-[#141414] p-1"
            >
              {TYPE_OPTIONS.map((option) => {
                const isSelected = filters.type === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChangeType(option.value)}
                    aria-pressed={isSelected}
                    className={`min-h-10 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#f5f5f5] text-[#0a0a0a]'
                        : 'text-[#8f8f8f] hover:text-[#f5f5f5]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category select */}
          <div className="min-w-0">
            <label
              htmlFor="filter-category"
              className="mb-2 block text-xs font-medium text-[#8f8f8f]"
            >
              Category
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(event) => onChangeCategory(event.target.value)}
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-sm text-[#f5f5f5] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
            >
              <option value="all">All categories</option>
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* From date */}
          <div className="min-w-0">
            <label
              htmlFor="filter-date-from"
              className="mb-2 block text-xs font-medium text-[#8f8f8f]"
            >
              From
            </label>
            <input
              id="filter-date-from"
              type="date"
              value={filters.dateFrom}
              onChange={(event) => onChangeDateFrom(event.target.value)}
              aria-invalid={Boolean(dateRangeError)}
              aria-describedby={dateRangeError ? 'date-range-error' : undefined}
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-sm text-[#f5f5f5] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
            />
          </div>

          {/* To date */}
          <div className="min-w-0">
            <label
              htmlFor="filter-date-to"
              className="mb-2 block text-xs font-medium text-[#8f8f8f]"
            >
              To
            </label>
            <input
              id="filter-date-to"
              type="date"
              value={filters.dateTo}
              onChange={(event) => onChangeDateTo(event.target.value)}
              aria-invalid={Boolean(dateRangeError)}
              aria-describedby={dateRangeError ? 'date-range-error' : undefined}
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-sm text-[#f5f5f5] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
            />
          </div>

          {/* Reset button (desktop & tablet) */}
          <div className="hidden md:flex lg:justify-end">
            <button
              type="button"
              onClick={onReset}
              disabled={!hasActiveFilters}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 lg:w-auto whitespace-nowrap"
            >
              Reset filters
            </button>
          </div>
        </div>

        {dateRangeError && (
          <p
            id="date-range-error"
            role="alert"
            className="mt-3 text-xs font-medium text-[#e07a73]"
          >
            {dateRangeError}
          </p>
        )}
      </div>
    </section>
  );
}
