import { useState, useMemo, useCallback } from 'react';
import { DEFAULT_SORT_BY } from '../constants/transactionOptions';
import {
  filterTransactions,
  sortTransactions,
} from '../utils/transactionHelpers';

export default function useTransactionFilters(transactions) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState(DEFAULT_SORT_BY);

  const processedTransactions = useMemo(() => {
    const filtered = filterTransactions(transactions, {
      searchQuery,
      typeFilter,
      categoryFilter,
    });
    return sortTransactions(filtered, sortBy);
  }, [transactions, searchQuery, typeFilter, categoryFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    typeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    sortBy !== DEFAULT_SORT_BY;

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setSortBy(DEFAULT_SORT_BY);
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    typeFilter,
    setTypeFilter,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    processedTransactions,
    hasActiveFilters,
    resetFilters,
  };
}
