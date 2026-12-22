import React, { useState, useEffect, useMemo, useRef } from 'react';
import AppHeader from './components/AppHeader';
import SummaryCards from './components/SummaryCards';
import TransactionToolbar from './components/TransactionToolbar';
import TransactionTable from './components/TransactionTable';
import TransactionFormModal from './components/TransactionFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import ResetConfirmModal from './components/ResetConfirmModal';
import Toast from './components/Toast';
import {
  processProofFile,
  ProofPreviewModal,
} from './features/payment-proof';
import {
  CATEGORIES,
  ALL_CATEGORIES,
  SEED_TRANSACTIONS,
} from './data/seedTransactions';

const STORAGE_KEY = 'kasku_transactions_v1';

const loadInitialTransactions = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_TRANSACTIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_TRANSACTIONS;
  } catch {
    return SEED_TRANSACTIONS;
  }
};

export default function App() {
  const [transactions, setTransactions] = useState(loadInitialTransactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    type: 'expense',
    category: CATEGORIES.expense[0],
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
    proof: null,
  });
  const [formErrors, setFormErrors] = useState({});
  const [isProcessingProof, setIsProcessingProof] = useState(false);
  const proofInputRef = useRef(null);

  const [previewTarget, setPreviewTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      setToast({
        message: 'Penyimpanan lokal penuh. Hapus beberapa bukti atau gunakan file lebih kecil.',
        variant: 'info',
      });
    }
  }, [transactions]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, variant = 'success') => {
    setToast({ message, variant });
  };

  const summary = useMemo(() => {
    return transactions.reduce(
      (acc, tx) => {
        if (tx.type === 'income') acc.income += tx.amount;
        else acc.expense += tx.amount;
        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [transactions]);

  const processedTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = transactions.filter((tx) => {
      const matchesSearch =
        !q ||
        tx.title.toLowerCase().includes(q) ||
        (tx.note && tx.note.toLowerCase().includes(q)) ||
        tx.category.toLowerCase().includes(q);
      const matchesType = typeFilter === 'all' || tx.type === typeFilter;
      const matchesCategory =
        categoryFilter === 'all' || tx.category === categoryFilter;
      return matchesSearch && matchesType && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'date-desc':
          return b.date.localeCompare(a.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'title-asc':
          return a.title.localeCompare(b.title, 'id');
        case 'title-desc':
          return b.title.localeCompare(a.title, 'id');
        default:
          return 0;
      }
    });
  }, [transactions, searchQuery, typeFilter, categoryFilter, sortBy]);

  const totalItems = processedTransactions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedTransactions = useMemo(() => {
    const startIdx = (safePage - 1) * itemsPerPage;
    return processedTransactions.slice(startIdx, startIdx + itemsPerPage);
  }, [processedTransactions, safePage, itemsPerPage]);

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setSortBy('date-desc');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    typeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    sortBy !== 'date-desc';

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({
      title: '',
      type: 'expense',
      category: CATEGORIES.expense[0],
      amount: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
      proof: null,
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const openEditModal = (tx) => {
    setEditingId(tx.id);
    setFormData({
      title: tx.title,
      type: tx.type,
      category: tx.category,
      amount: String(tx.amount),
      date: tx.date,
      note: tx.note || '',
      proof: tx.proof || null,
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleProofChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingProof(true);
    try {
      const processedProof = await processProofFile(file);
      setFormData((prev) => ({
        ...prev,
        proof: processedProof,
      }));
      setFormErrors((prev) => ({ ...prev, proof: '' }));
    } catch (err) {
      setFormErrors((prev) => ({
        ...prev,
        proof: err instanceof Error ? err.message : 'Gagal memproses file bukti pembayaran.',
      }));
      e.target.value = '';
    } finally {
      setIsProcessingProof(false);
    }
  };

  const handleRemoveProof = () => {
    setFormData((prev) => ({ ...prev, proof: null }));
    if (proofInputRef.current) {
      proofInputRef.current.value = '';
    }
  };

  const handleFormTypeChange = (newType) => {
    const validCategories = CATEGORIES[newType];
    setFormData((prev) => ({
      ...prev,
      type: newType,
      category: validCategories.includes(prev.category)
        ? prev.category
        : validCategories[0],
    }));
  };

  const handleFormFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    const trimmedTitle = formData.title.trim();
    const numericAmount = Number(formData.amount);

    if (!trimmedTitle) errors.title = 'Judul transaksi wajib diisi.';
    else if (trimmedTitle.length < 3) errors.title = 'Judul minimal 3 karakter.';
    else if (trimmedTitle.length > 60) errors.title = 'Judul maksimal 60 karakter.';

    if (!formData.amount || Number.isNaN(numericAmount)) {
      errors.amount = 'Nominal wajib diisi dengan angka.';
    } else if (numericAmount <= 0) {
      errors.amount = 'Nominal harus lebih besar dari Rp 0.';
    } else if (numericAmount > 1000000000) {
      errors.amount = 'Nominal terlalu besar (maks. Rp 1 Miliar).';
    }

    if (!formData.date) errors.date = 'Tanggal wajib dipilih.';
    if (formData.note.trim().length > 120) {
      errors.note = 'Catatan maksimal 120 karakter.';
    }
    if (!formData.proof) {
      errors.proof = 'Bukti pembayaran wajib diunggah.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isProcessingProof || !validateForm()) return;

    const payload = {
      title: formData.title.trim(),
      type: formData.type,
      category: formData.category,
      amount: Math.round(Number(formData.amount)),
      date: formData.date,
      note: formData.note.trim(),
      proof: formData.proof,
    };

    if (editingId) {
      setTransactions((prev) =>
        prev.map((tx) => (tx.id === editingId ? { ...tx, ...payload } : tx))
      );
      showToast('Transaksi berhasil diperbarui.');
    } else {
      setTransactions((prev) => [{ id: `tx-${Date.now()}`, ...payload }, ...prev]);
      setCurrentPage(1);
      showToast('Transaksi baru berhasil ditambahkan.');
    }
    setIsFormOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setTransactions((prev) =>
      prev.filter((tx) => tx.id !== deleteTarget.id)
    );
    showToast(`"${deleteTarget.title}" dihapus.`, 'info');
    setDeleteTarget(null);
  };

  const handleResetConfirm = () => {
    setTransactions(SEED_TRANSACTIONS);
    resetFilters();
    setIsResetConfirmOpen(false);
    showToast('Data demo berhasil dipulihkan.');
  };

  const startItem = totalItems === 0 ? 0 : (safePage - 1) * itemsPerPage + 1;
  const endItem = Math.min(safePage * itemsPerPage, totalItems);

  return (
    <div>
      <Toast toast={toast} />

      <AppHeader
        onResetClick={() => setIsResetConfirmOpen(true)}
        onAddClick={openCreateModal}
      />

      <main className="main-container">
        <SummaryCards
          summary={summary}
          transactionCount={transactions.length}
        />

        <TransactionToolbar
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setCurrentPage(1);
          }}
          onClearSearch={() => {
            setSearchQuery('');
            setCurrentPage(1);
          }}
          typeFilter={typeFilter}
          onTypeFilterChange={(value) => {
            setTypeFilter(value);
            setCurrentPage(1);
          }}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={(value) => {
            setCategoryFilter(value);
            setCurrentPage(1);
          }}
          sortBy={sortBy}
          onSortByChange={(value) => {
            setSortBy(value);
            setCurrentPage(1);
          }}
          categories={ALL_CATEGORIES}
          hasActiveFilters={hasActiveFilters}
          totalItems={totalItems}
          onResetFilters={resetFilters}
        />

        <TransactionTable
          transactions={paginatedTransactions}
          totalItems={totalItems}
          hasActiveFilters={hasActiveFilters}
          startItem={startItem}
          endItem={endItem}
          safePage={safePage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(nextPerPage) => {
            setItemsPerPage(nextPerPage);
            setCurrentPage(1);
          }}
          onResetFilters={resetFilters}
          onCreateClick={openCreateModal}
          onEditClick={openEditModal}
          onDeleteClick={setDeleteTarget}
          onPreviewProof={setPreviewTarget}
        />
      </main>

      <TransactionFormModal
        isOpen={isFormOpen}
        editingId={editingId}
        formData={formData}
        formErrors={formErrors}
        categories={CATEGORIES}
        isProcessingProof={isProcessingProof}
        proofInputRef={proofInputRef}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        onTypeChange={handleFormTypeChange}
        onFieldChange={handleFormFieldChange}
        onProofChange={handleProofChange}
        onRemoveProof={handleRemoveProof}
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
