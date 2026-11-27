import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
  MAX_TITLE_LENGTH,
} from '../utils/constants.js';
import { isValidDateString } from '../utils/dates.js';

export const ACTION_TYPES = {
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  UPDATE_TRANSACTION: 'UPDATE_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  LOAD_SAMPLE_DATA: 'LOAD_SAMPLE_DATA',
  CLEAR_ALL: 'CLEAR_ALL',
};

export function isValidTransaction(item) {
  if (!item || typeof item !== 'object') return false;

  const { id, title, amount, type, category, date, createdAt } = item;

  if (typeof id !== 'string' || id.trim().length === 0) return false;
  if (
    typeof title !== 'string' ||
    title.trim().length === 0 ||
    title.trim().length > MAX_TITLE_LENGTH
  ) {
    return false;
  }

  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) return false;

  if (
    type !== TRANSACTION_TYPES.INCOME &&
    type !== TRANSACTION_TYPES.EXPENSE
  ) {
    return false;
  }

  const allowedCategories =
    type === TRANSACTION_TYPES.INCOME ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  if (typeof category !== 'string' || !allowedCategories.includes(category)) {
    return false;
  }

  if (!isValidDateString(date)) return false;

  if (createdAt !== undefined && !Number.isFinite(Number(createdAt))) {
    return false;
  }

  return true;
}

export function sanitizeTransactions(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isValidTransaction)
    .map((item) => ({
      id: item.id,
      title: item.title.trim(),
      amount: Math.round(Number(item.amount) * 100) / 100,
      type: item.type,
      category: item.category,
      date: item.date,
      createdAt: Number(item.createdAt) || Date.now(),
    }));
}

export function transactionReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.ADD_TRANSACTION: {
      if (!isValidTransaction(action.payload)) return state;
      return [action.payload, ...state];
    }

    case ACTION_TYPES.UPDATE_TRANSACTION: {
      if (!isValidTransaction(action.payload)) return state;
      return state.map((tx) =>
        tx.id === action.payload.id ? action.payload : tx
      );
    }

    case ACTION_TYPES.DELETE_TRANSACTION: {
      return state.filter((tx) => tx.id !== action.payload);
    }

    case ACTION_TYPES.LOAD_SAMPLE_DATA: {
      return sanitizeTransactions(action.payload);
    }

    case ACTION_TYPES.CLEAR_ALL: {
      return [];
    }

    default:
      return state;
  }
}
