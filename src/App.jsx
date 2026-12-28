import React, { useState, useCallback } from 'react';
import AppHeader from './components/AppHeader';
import SummaryCards from './components/SummaryCards';
import TransactionToolbar from './components/TransactionToolbar';
import TransactionTable from './components/TransactionTable';
import TransactionFormModal from './components/TransactionFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import ResetConfirmModal from './components/ResetConfirmModal';
import Toast from './components/Toast';
import { ProofPreviewModal } from './features/payment-proof';
import { CATEGORIES, ALL_CATEGORIES } from './data/seedTransactions';
import {
  useToast,
  useTransactions,
  useTransactionFilters,
  usePagination,
  useTransactionForm,
} from './hooks';

export default function App() {
  const { toast, showToast } = useToast();

  const {
    transactions,
    summary,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetTransactions,
  } = useTransactions(showToast);

  const filters = useTransactionFilters(transactions);
  const pagination = usePagination(filters.processedTransactions);

  const handleResetFilters = useCallback(() => {
    filters.resetFilters();
    pagination.resetPage();
  }, [filters, pagination]);

  const handleCreateTransaction = useCallback(
    (payload) => {
      addTransaction(payload);
      pagination.resetPage();
      showToast('Transaksi baru berhasil ditambahkan.');
    },
    [addTransaction, pagination, showToast]
  );

  const handleUpdateTransaction = useCallback(
    (id, payload) => {
      updateTransaction(id, payload);
      showToast('Transaksi berhasil diperbarui.');
    },
    [updateTransaction, showToast]
  );

  const form = useTransactionForm({
    onCreate: handleCreateTransaction,
    onUpdate: handleUpdateTransaction,
  });

  const [previewTarget, setPreviewTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    deleteTransaction(deleteTarget.id);
    showToast(`"${deleteTarget.title}" dihapus.`, 'info');
    setDeleteTarget(null);
  };

  const handleResetConfirm = () => {
    resetTransactions();
    handleResetFilters();
    setIsResetConfirmOpen(false);
    showToast('Data demo berhasil dipulihkan.');
  };

  const withPageReset = (setter) => (value) => {
    setter(value);
    pagination.resetPage();
  };

  return (
    <div>
      <Toast toast={toast} />

      <AppHeader
        onResetClick={() => setIsResetConfirmOpen(true)}
        onAddClick={form.openCreateModal}
      />

      <main className="main-container">
        <SummaryCards
          summary={summary}
          transactionCount={transactions.length}
        />

        <TransactionToolbar
          searchQuery={filters.searchQuery}
          onSearchChange={withPageReset(filters.setSearchQuery)}
          onClearSearch={() => withPageReset(filters.setSearchQuery)('')}
          typeFilter={filters.typeFilter}
          onTypeFilterChange={withPageReset(filters.setTypeFilter)}
          categoryFilter={filters.categoryFilter}
          onCategoryFilterChange={withPageReset(filters.setCategoryFilter)}
          sortBy={filters.sortBy}
          onSortByChange={withPageReset(filters.setSortBy)}
          categories={ALL_CATEGORIES}
          hasActiveFilters={filters.hasActiveFilters}
          totalItems={pagination.totalItems}
          onResetFilters={handleResetFilters}
        />

        <TransactionTable
          transactions={pagination.paginatedItems}
          totalItems={pagination.totalItems}
          hasActiveFilters={filters.hasActiveFilters}
          startItem={pagination.startItem}
          endItem={pagination.endItem}
          safePage={pagination.safePage}
          totalPages={pagination.totalPages}
          itemsPerPage={pagination.itemsPerPage}
          onPageChange={pagination.setCurrentPage}
          onItemsPerPageChange={pagination.handleItemsPerPageChange}
          onResetFilters={handleResetFilters}
          onCreateClick={form.openCreateModal}
          onEditClick={form.openEditModal}
          onDeleteClick={setDeleteTarget}
          onPreviewProof={setPreviewTarget}
        />
      </main>

      <TransactionFormModal
        isOpen={form.isFormOpen}
        editingId={form.editingId}
        formData={form.formData}
        formErrors={form.formErrors}
        categories={CATEGORIES}
        isProcessingProof={form.isProcessingProof}
        proofInputRef={form.proofInputRef}
        onClose={form.closeFormModal}
        onSubmit={form.handleSubmit}
        onTypeChange={form.handleTypeChange}
        onFieldChange={form.handleFieldChange}
        onProofChange={form.handleProofChange}
        onRemoveProof={form.handleRemoveProof}
      />

      <ProofPreviewModal
        transaction={previewTarget}
        onClose={() => setPreviewTarget(null)}
      />

      <DeleteConfirmModal
        deleteTarget={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />

      <ResetConfirmModal
        isOpen={isResetConfirmOpen}
        onCancel={() => setIsResetConfirmOpen(false)}
        onConfirm={handleResetConfirm}
      />
    </div>
  );
}
