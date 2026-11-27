export const STORAGE_KEY = 'expense_tracker_transactions_v1';

export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Bills',
  'Shopping',
  'Health',
  'Entertainment',
  'Education',
  'Other',
];

export const INCOME_CATEGORIES = [
  'Salary',
  'Business',
  'Gift',
  'Other',
];

// Unique combined list preserving readable order for "All" filter dropdown
export const ALL_CATEGORIES = Array.from(
  new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])
);

export const MAX_TITLE_LENGTH = 60;

export function getCategoriesForType(type) {
  return type === TRANSACTION_TYPES.INCOME
    ? INCOME_CATEGORIES
    : EXPENSE_CATEGORIES;
}

export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
