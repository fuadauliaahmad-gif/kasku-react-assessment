import React from 'react';
import { AlertCircle, FileText, Paperclip } from 'lucide-react';

/**
 * Form field for uploading, previewing, and removing a payment proof file.
 */
export default function ProofField({
  inputRef,
  proof,
  error,
  isProcessing,
  onChange,
  onRemove,
}) {
  return (
    <div className="form-group">
      <label htmlFor="tx-proof">
        <span>
          bukti pembayaran <span className="required-mark">*</span>
        </span>
        <span style={{ fontWeight: 400, textTransform: 'none' }} />
      </label>
      <input
        ref={inputRef}
        type="file"
        id="tx-proof"
        accept="image/*,.pdf"
        className={`form-control ${error ? 'has-error' : ''}`}
        onChange={onChange}
      />
      {isProcessing && (
        <p className="proof-status-text">Memproses file...</p>
      )}
      {proof && (
        <div className="proof-preview-box">
          <div className="proof-preview-header">
            <span className="proof-file-name">
              <Paperclip size={14} />
              {proof.name}
            </span>
            <button
              type="button"
              className="link-btn"
              style={{ color: 'var(--expense-red)' }}
              onClick={onRemove}
            >
              Hapus
            </button>
          </div>
          {proof.type?.startsWith('image/') ? (
            <img
              src={proof.data}
              alt="Preview bukti pembayaran"
              className="proof-preview-img"
            />
          ) : (
            <div className="proof-pdf-badge">
              <FileText size={16} />
              <span>Dokumen PDF siap disimpan</span>
            </div>
          )}
        </div>
      )}
      {error && (
        <p className="error-text">
          <AlertCircle size={13} />
          {error}
        </p>
      )}
    </div>
  );
}
