import { useState, useMemo, useCallback } from 'react';
import { DEFAULT_ITEMS_PER_PAGE } from '../constants/transactionOptions';

export default function usePagination(
  items,
  initialItemsPerPage = DEFAULT_ITEMS_PER_PAGE
) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const startIdx = (safePage - 1) * itemsPerPage;
    return items.slice(startIdx, startIdx + itemsPerPage);
  }, [items, safePage, itemsPerPage]);

  const startItem = totalItems === 0 ? 0 : (safePage - 1) * itemsPerPage + 1;
  const endItem = Math.min(safePage * itemsPerPage, totalItems);

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const handleItemsPerPageChange = useCallback((nextPerPage) => {
    setItemsPerPage(nextPerPage);
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    totalItems,
    totalPages,
    safePage,
    startItem,
    endItem,
    paginatedItems,
    resetPage,
    handleItemsPerPageChange,
  };
}
