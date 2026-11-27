import {
  createContext,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import {
  ACTION_TYPES,
  sanitizeTransactions,
  transactionReducer,
} from '../reducers/transactionReducer.js';
import {
  readFromLocalStorage,
  writeToLocalStorage,
} from '../hooks/useLocalStorage.js';
import { STORAGE_KEY, generateId } from '../utils/constants.js';
import { createSampleTransactions } from '../utils/sampleData.js';

export const TransactionContext = createContext(null);

function initializeTransactions() {
  return readFromLocalStorage(STORAGE_KEY, [], sanitizeTransactions);
}

export function TransactionProvider({ children }) {
  const [transactions, dispatch] = useReducer(
    transactionReducer,
    undefined,
    initializeTransactions
  );

  useEffect(() => {
    writeToLocalStorage(STORAGE_KEY, transactions);
  }, [transactions]);

  const addTransaction = useCallback((data) => {
    const nextTransaction = {
      id: generateId(),
      title: data.title.trim(),
      amount: Math.round(Number(data.amount) * 100) / 100,
      type: data.type,
      category: data.category,
      date: data.date,
      createdAt: Date.now(),
    };
    dispatch({ type: ACTION_TYPES.ADD_TRANSACTION, payload: nextTransaction });
  }, []);

  const updateTransaction = useCallback((existingTransaction, updates) => {
    const updatedTransaction = {
      ...existingTransaction,
      title: updates.title.trim(),
      amount: Math.round(Number(updates.amount) * 100) / 100,
      type: updates.type,
      category: updates.category,
      date: updates.date,
    };
    dispatch({
      type: ACTION_TYPES.UPDATE_TRANSACTION,
      payload: updatedTransaction,
    });
  }, []);

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: ACTION_TYPES.DELETE_TRANSACTION, payload: id });
  }, []);

  const loadSampleData = useCallback(() => {
    dispatch({
      type: ACTION_TYPES.LOAD_SAMPLE_DATA,
      payload: createSampleTransactions(),
    });
  }, []);

  const clearAllTransactions = useCallback(() => {
    dispatch({ type: ACTION_TYPES.CLEAR_ALL });
  }, []);

  // All-time balance derived via useMemo (never stored in state)
  const balance = useMemo(() => {
    return transactions.reduce((acc, tx) => {
      return tx.type === 'income' ? acc + tx.amount : acc - tx.amount;
    }, 0);
  }, [transactions]);

  const value = useMemo(
    () => ({
      transactions,
      balance,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      loadSampleData,
      clearAllTransactions,
    }),
    [
      transactions,
      balance,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      loadSampleData,
      clearAllTransactions,
    ]
  );

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}
