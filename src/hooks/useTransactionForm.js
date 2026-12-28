import { useState, useRef, useCallback } from 'react';
import { CATEGORIES } from '../data/seedTransactions';
import { processProofFile } from '../features/payment-proof';
import {
  getDefaultFormData,
  createTransactionPayload,
} from '../utils/transactionHelpers';
import { validateTransactionForm } from '../utils/validateTransaction';

export default function useTransactionForm({ onCreate, onUpdate }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(getDefaultFormData);
  const [formErrors, setFormErrors] = useState({});
  const [isProcessingProof, setIsProcessingProof] = useState(false);
  const proofInputRef = useRef(null);

  const openCreateModal = useCallback(() => {
    setEditingId(null);
    setFormData(getDefaultFormData());
    setFormErrors({});
    setIsFormOpen(true);
  }, []);

  const openEditModal = useCallback((tx) => {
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
  }, []);

  const closeFormModal = useCallback(() => {
    setIsFormOpen(false);
  }, []);

  const handleTypeChange = useCallback((newType) => {
    const validCategories = CATEGORIES[newType];
    setFormData((prev) => ({
      ...prev,
      type: newType,
      category: validCategories.includes(prev.category)
        ? prev.category
        : validCategories[0],
    }));
  }, []);

  const handleFieldChange = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) =>
      prev[field] ? { ...prev, [field]: '' } : prev
    );
  }, []);

  const handleProofChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingProof(true);
    try {
      const processedProof = await processProofFile(file);
      setFormData((prev) => ({ ...prev, proof: processedProof }));
      setFormErrors((prev) => ({ ...prev, proof: '' }));
    } catch (err) {
      setFormErrors((prev) => ({
        ...prev,
        proof:
          err instanceof Error
            ? err.message
            : 'Gagal memproses file bukti pembayaran.',
      }));
      e.target.value = '';
    } finally {
      setIsProcessingProof(false);
    }
  }, []);

  const handleRemoveProof = useCallback(() => {
    setFormData((prev) => ({ ...prev, proof: null }));
    if (proofInputRef.current) {
      proofInputRef.current.value = '';
    }
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (isProcessingProof) return;

      const errors = validateTransactionForm(formData);
      setFormErrors(errors);
      if (Object.keys(errors).length > 0) return;

      const payload = createTransactionPayload(formData);
      if (editingId) {
        onUpdate(editingId, payload);
      } else {
        onCreate(payload);
      }
      setIsFormOpen(false);
    },
    [editingId, formData, isProcessingProof, onCreate, onUpdate]
  );

  return {
    isFormOpen,
    editingId,
    formData,
    formErrors,
    isProcessingProof,
    proofInputRef,
    openCreateModal,
    openEditModal,
    closeFormModal,
    handleTypeChange,
    handleFieldChange,
    handleProofChange,
    handleRemoveProof,
    handleSubmit,
  };
}
