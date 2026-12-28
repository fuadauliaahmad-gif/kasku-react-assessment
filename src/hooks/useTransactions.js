import { useState, useEffect, useMemo, useCallback } from 'react';
import { SEED_TRANSACTIONS } from '../data/seedTransactions';
import {
  loadTransactionsFromStorage,
  saveTransactionsToStorage,
} from '../utils/storage';
import { calculateSummary } from '../utils/transactionHelpers';

export default function useTransactions(onStorageError) {
  const [transactions, setTransactions] = useState(loadTransactionsFromStorage);

  useEffect(() => {
    const result = saveTransactionsToStorage(transactions);
    if (!result.ok && onStorageError) {
      onStorageError(result.error, 'info');
    }
  }, [transactions, onStorageError]);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);

  const addTransaction = useCallback((payload) => {
    setTransactions((prev) => [{ id: `tx-${Date.now()}`, ...payload }, ...prev]);
  }, []);

  const updateTransaction = useCallback((id, payload) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...payload } : tx))
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }, []);

  const resetTransactions = useCallback(() => {
    setTransactions(SEED_TRANSACTIONS);
  }, []);

  return {
    transactions,
    summary,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetTransactions,
  };
}
