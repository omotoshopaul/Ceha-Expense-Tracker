import { useState, useEffect, useRef } from 'react';
import Modal from './Modal.jsx';
import {
  MAX_TITLE_LENGTH,
  TRANSACTION_TYPES,
  getCategoriesForType,
} from '../utils/constants.js';
import { getTodayDateString, isValidDateString } from '../utils/dates.js';

function createInitialFormState(initialTransaction) {
  if (initialTransaction) {
    return {
      type: initialTransaction.type,
      title: initialTransaction.title,
      amount: String(initialTransaction.amount),
      category: initialTransaction.category,
      date: initialTransaction.date,
    };
  }
  return {
    type: TRANSACTION_TYPES.EXPENSE,
    title: '',
    amount: '',
    category: getCategoriesForType(TRANSACTION_TYPES.EXPENSE)[0],
    date: getTodayDateString(),
  };
}

function validateForm(values) {
  const errors = {};
  const trimmedTitle = values.title.trim();

  if (!trimmedTitle) {
    errors.title = 'Please enter a title.';
  } else if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    errors.title = `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`;
  }

  const normalizedAmount = values.amount.replace(/,/g, '').trim();
  if (!normalizedAmount) {
    errors.amount = 'Please enter an amount.';
  } else if (!/^\d+(\.\d{1,2})?$/.test(normalizedAmount)) {
    errors.amount = 'Enter a positive number with up to 2 decimal places.';
  } else {
    const parsedAmount = Number(normalizedAmount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      errors.amount = 'Amount must be greater than 0.';
    }
  }

  const validCategories = getCategoriesForType(values.type);
  if (!validCategories.includes(values.category)) {
    errors.category = 'Please choose a valid category.';
  }

  if (!values.date || !isValidDateString(values.date)) {
    errors.date = 'Please select a valid date.';
  }

  return errors;
}

export default function TransactionForm({
  isOpen,
  onClose,
  onSubmit,
  initialTransaction = null,
}) {
  const [values, setValues] = useState(() =>
    createInitialFormState(initialTransaction)
  );
  const [errors, setErrors] = useState({});
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      setValues(createInitialFormState(initialTransaction));
      setErrors({});
      isSubmittingRef.current = false;
    }
  }, [isOpen, initialTransaction]);

  const categories = getCategoriesForType(values.type);
  const isEditing = Boolean(initialTransaction);

  function handleTypeChange(nextType) {
    const nextCategories = getCategoriesForType(nextType);
    setValues((prev) => ({
      ...prev,
      type: nextType,
      category: nextCategories.includes(prev.category)
        ? prev.category
        : nextCategories[0],
    }));
    setErrors((prev) => ({ ...prev, category: undefined }));
  }

  function handleFieldChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    isSubmittingRef.current = true;
    const numericAmount = Number(values.amount.replace(/,/g, '').trim());

    onSubmit({
      type: values.type,
      title: values.title.trim(),
      amount: Math.round(numericAmount * 100) / 100,
      category: values.category,
      date: values.date,
    });
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Transaction' : 'Add Transaction'}
      titleId="transaction-form-title"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Segmented Type Selector */}
        <div>
          <span className="mb-2 block text-xs font-medium text-[#8f8f8f]">
            Transaction Type
          </span>
          <div
            role="group"
            aria-label="Transaction type"
            className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-[#1c1c1c] p-1"
          >
            <button
              type="button"
              onClick={() => handleTypeChange(TRANSACTION_TYPES.EXPENSE)}
              aria-pressed={values.type === TRANSACTION_TYPES.EXPENSE}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                values.type === TRANSACTION_TYPES.EXPENSE
                  ? 'bg-[#f5f5f5] text-[#0a0a0a]'
                  : 'text-[#8f8f8f] hover:text-[#f5f5f5]'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange(TRANSACTION_TYPES.INCOME)}
              aria-pressed={values.type === TRANSACTION_TYPES.INCOME}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                values.type === TRANSACTION_TYPES.INCOME
                  ? 'bg-[#f5f5f5] text-[#0a0a0a]'
                  : 'text-[#8f8f8f] hover:text-[#f5f5f5]'
              }`}
            >
              Income
            </button>
          </div>
        </div>

        {/* Title */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="tx-title"
              className="text-xs font-medium text-[#8f8f8f]"
            >
              Title
            </label>
            <span className="text-xs text-[#8f8f8f] tabular-nums">
              {values.title.length}/{MAX_TITLE_LENGTH}
            </span>
          </div>
          <input
            id="tx-title"
            type="text"
            value={values.title}
            maxLength={MAX_TITLE_LENGTH}
            onChange={(event) => handleFieldChange('title', event.target.value)}
            placeholder={
              values.type === TRANSACTION_TYPES.INCOME
                ? 'e.g. Monthly Salary'
                : 'e.g. Groceries at Shoprite'
            }
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'tx-title-error' : undefined}
            className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#1c1c1c] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#666666] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
          />
          {errors.title && (
            <p
              id="tx-title-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#e07a73]"
            >
              {errors.title}
            </p>
          )}
        </div>

        {/* Amount */}
        <div>
          <label
            htmlFor="tx-amount"
            className="mb-2 block text-xs font-medium text-[#8f8f8f]"
          >
            Amount (₦)
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm font-semibold text-[#8f8f8f]"
            >
              ₦
            </span>
            <input
              id="tx-amount"
              type="text"
              inputMode="decimal"
              value={values.amount}
              onChange={(event) =>
                handleFieldChange('amount', event.target.value)
              }
              placeholder="0.00"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'tx-amount-error' : undefined}
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#1c1c1c] py-3 pr-4 pl-9 text-sm text-[#f5f5f5] tabular-nums placeholder:text-[#666666] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
            />
          </div>
          {errors.amount && (
            <p
              id="tx-amount-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#e07a73]"
            >
              {errors.amount}
            </p>
          )}
        </div>

        {/* Category & Date */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="tx-category"
              className="mb-2 block text-xs font-medium text-[#8f8f8f]"
            >
              Category
            </label>
            <select
              id="tx-category"
              value={values.category}
              onChange={(event) =>
                handleFieldChange('category', event.target.value)
              }
              aria-invalid={Boolean(errors.category)}
              aria-describedby={
                errors.category ? 'tx-category-error' : undefined
              }
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#1c1c1c] px-4 py-3 text-sm text-[#f5f5f5] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p
                id="tx-category-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#e07a73]"
              >
                {errors.category}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor="tx-date"
              className="mb-2 block text-xs font-medium text-[#8f8f8f]"
            >
              Date
            </label>
            <input
              id="tx-date"
              type="date"
              value={values.date}
              onChange={(event) =>
                handleFieldChange('date', event.target.value)
              }
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'tx-date-error' : undefined}
              className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#1c1c1c] px-4 py-3 text-sm text-[#f5f5f5] transition-colors duration-150 hover:border-white/20 focus:border-white/40"
            />
            {errors.date && (
              <p
                id="tx-date-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#e07a73]"
              >
                {errors.date}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f5f5f5] px-6 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white whitespace-nowrap"
          >
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
