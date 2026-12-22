import React from 'react';
import { Download, X } from 'lucide-react';

/**
 * Modal dialog for inspecting or downloading a stored payment proof.
 */
export default function ProofPreviewModal({ transaction, onClose }) {
  if (!transaction?.proof) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Bukti Pembayaran</h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Tutup preview"
          >
            <X size={18} />
          </button>
        </div>
        <div className="modal-form">
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <strong>{transaction.title}</strong> — {transaction.proof.name}
          </div>
          {transaction.proof.type?.startsWith('image/') ? (
            <img
              src={transaction.proof.data}
              alt={`Bukti ${transaction.title}`}
              className="proof-modal-img"
            />
          ) : (
            <iframe
              src={transaction.proof.data}
              title={`Bukti ${transaction.title}`}
              className="proof-modal-pdf"
            />
          )}
          <div className="modal-footer">
            <a
              href={transaction.proof.data}
              download={transaction.proof.name}
              className="btn btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              <Download size={16} />
              <span>Unduh File</span>
            </a>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onClose}
            >
              udah toh?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
