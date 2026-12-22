import React from 'react';
import { FileText } from 'lucide-react';

/**
 * Displays a compact clickable thumbnail (image or PDF badge) for a transaction proof.
 */
export default function ProofThumbnail({ transaction, onPreview }) {
  if (!transaction.proof) {
    return <span className="proof-empty">-</span>;
  }

  if (transaction.proof.type?.startsWith('image/')) {
    return (
      <button
        type="button"
        className="proof-thumb-btn"
        onClick={() => onPreview(transaction)}
        title={`Lihat bukti: ${transaction.proof.name}`}
        aria-label={`Lihat bukti pembayaran ${transaction.title}`}
      >
        <img
          src={transaction.proof.data}
          alt={`Bukti ${transaction.title}`}
          className="proof-thumb-img"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      className="proof-link-btn"
      onClick={() => onPreview(transaction)}
      title={`Lihat PDF: ${transaction.proof.name}`}
    >
      <FileText size={14} />
      <span>PDF</span>
    </button>
  );
}
