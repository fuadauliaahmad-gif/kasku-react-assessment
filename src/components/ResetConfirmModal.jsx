import React from 'react';

export default function ResetConfirmModal({ isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card compact" role="dialog" aria-modal="true">
        <h3 style={{ margin: '0 0 8px' }}>Pulihkan Data Demo?</h3>
        <p style={{ margin: '0 0 18px', fontSize: '0.875rem', color: '#475569' }}>
          Semua perubahan lokal saat ini akan digantikan oleh 14 data transaksi awal.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onConfirm}
          >
            Pulihkan
          </button>
        </div>
      </div>
    </div>
  );
}
