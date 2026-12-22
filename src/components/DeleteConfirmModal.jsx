import React from 'react';
import { formatRupiah } from '../utils/formatters';

export default function DeleteConfirmModal({ deleteTarget, onCancel, onConfirm }) {
  if (!deleteTarget) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card compact" role="dialog" aria-modal="true">
        <h3 style={{ margin: '0 0 8px' }}>Hapus Transaksi?</h3>
        <p style={{ margin: '0 0 18px', fontSize: '0.875rem', color: '#475569' }}>
          Transaksi <strong>"{deleteTarget.title}"</strong> senilai{' '}
          {formatRupiah(deleteTarget.amount)} akan dihapus permanen.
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
            className="btn btn-danger"
            onClick={onConfirm}
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
