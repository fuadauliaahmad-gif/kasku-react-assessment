import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { ProofField } from '../features/payment-proof';

export default function TransactionFormModal({
  isOpen,
  editingId,
  formData,
  formErrors,
  categories,
  isProcessingProof,
  proofInputRef,
  onClose,
  onSubmit,
  onTypeChange,
  onFieldChange,
  onProofChange,
  onRemoveProof,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>{editingId ? 'Edit Transaksi' : 'Tambah Transaksi Baru'}</h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Tutup modal"
          >
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={onSubmit} noValidate>
          <div className="form-group">
            <label>Tipe Transaksi</label>
            <div className="type-toggle">
              <button
                type="button"
                className={`toggle-btn ${
                  formData.type === 'expense' ? 'active-expense' : ''
                }`}
                onClick={() => onTypeChange('expense')}
              >
                Pengeluaran
              </button>
              <button
                type="button"
                className={`toggle-btn ${
                  formData.type === 'income' ? 'active-income' : ''
                }`}
                onClick={() => onTypeChange('income')}
              >
                Pemasukan
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tx-title">
              <span>
                Judul Transaksi <span className="required-mark">*</span>
              </span>
            </label>
            <input
              id="tx-title"
              type="text"
              className={`form-control ${formErrors.title ? 'has-error' : ''}`}
              value={formData.title}
              onChange={(e) => onFieldChange('title', e.target.value)}
              placeholder="Contoh: Beli Makan Siang"
            />
            {formErrors.title && (
              <p className="error-text">
                <AlertCircle size={13} />
                {formErrors.title}
              </p>
            )}
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="tx-amount">
                <span>
                  Nominal (Rp) <span className="required-mark">*</span>
                </span>
              </label>
              <input
                id="tx-amount"
                type="number"
                min="1"
                className={`form-control tabular-nums ${
                  formErrors.amount ? 'has-error' : ''
                }`}
                value={formData.amount}
                onChange={(e) => onFieldChange('amount', e.target.value)}
                placeholder="50000"
              />
              {formErrors.amount && (
                <p className="error-text">
                  <AlertCircle size={13} />
                  {formErrors.amount}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="tx-date">
                <span>
                  Tanggal <span className="required-mark">*</span>
                </span>
              </label>
              <input
                id="tx-date"
                type="date"
                className={`form-control ${formErrors.date ? 'has-error' : ''}`}
                value={formData.date}
                onChange={(e) => onFieldChange('date', e.target.value)}
              />
              {formErrors.date && (
                <p className="error-text">
                  <AlertCircle size={13} />
                  {formErrors.date}
                </p>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tx-category">
              <span>
                Kategori <span className="required-mark">*</span>
              </span>
            </label>
            <select
              id="tx-category"
              className="form-control"
              value={formData.category}
              onChange={(e) => onFieldChange('category', e.target.value)}
            >
              {categories[formData.type].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="tx-note">
              <span>Catatan (Opsional)</span>
              <span>{formData.note.length}/120</span>
            </label>
            <textarea
              id="tx-note"
              rows={2}
              className={`form-control ${formErrors.note ? 'has-error' : ''}`}
              value={formData.note}
              onChange={(e) => onFieldChange('note', e.target.value)}
              placeholder="Keterangan singkat transaksi..."
            />
            {formErrors.note && (
              <p className="error-text">
                <AlertCircle size={13} />
                {formErrors.note}
              </p>
            )}
          </div>

          <ProofField
            inputRef={proofInputRef}
            proof={formData.proof}
            error={formErrors.proof}
            isProcessing={isProcessingProof}
            onChange={onProofChange}
            onRemove={onRemoveProof}
          />

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isProcessingProof}
            >
              {isProcessingProof
                ? 'Memproses...'
                : editingId
                ? 'Simpan Perubahan'
                : 'Simpan Transaksi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
