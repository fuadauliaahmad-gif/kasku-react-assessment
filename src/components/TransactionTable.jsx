import React from 'react';
import { Search, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProofThumbnail } from '../features/payment-proof';
import { formatRupiah, formatDateID } from '../utils/formatters';

export default function TransactionTable({
  transactions,
  totalItems,
  hasActiveFilters,
  startItem,
  endItem,
  safePage,
  totalPages,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  onResetFilters,
  onCreateClick,
  onEditClick,
  onDeleteClick,
  onPreviewProof,
}) {
  return (
    <section className="table-card">
      {transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Search size={24} />
          </div>
          <h2>Tidak ada transaksi ditemukan</h2>
          <p>
            {hasActiveFilters
              ? 'Coba ubah kata kunci pencarian atau reset filter yang sedang aktif.'
              : 'Belum ada transaksi tercatat. Klik Tambah Transaksi untuk memulai.'}
          </p>
          <button
            type="button"
            className={`btn ${hasActiveFilters ? 'btn-secondary' : 'btn-primary'}`}
            onClick={hasActiveFilters ? onResetFilters : onCreateClick}
          >
            {hasActiveFilters ? 'Reset Filter' : 'Tambah Transaksi'}
          </button>
        </div>
      ) : (
        <>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Transaksi</th>
                  <th>Kategori</th>
                  <th>Tanggal</th>
                  <th>Bukti</th>
                  <th className="text-right">Nominal</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>
                      <div className="tx-title">{tx.title}</div>
                      {tx.note && <div className="tx-note">{tx.note}</div>}
                    </td>
                    <td>
                      <span className="category-pill">{tx.category}</span>
                    </td>
                    <td>{formatDateID(tx.date)}</td>
                    <td>
                      <ProofThumbnail
                        transaction={tx}
                        onPreview={onPreviewProof}
                      />
                    </td>
                    <td
                      className={`text-right tabular-nums ${
                        tx.type === 'income' ? 'amount-income' : 'amount-expense'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'} {formatRupiah(tx.amount)}
                    </td>
                    <td className="text-right">
                      <button
                        type="button"
                        className="btn-icon edit"
                        aria-label={`Edit ${tx.title}`}
                        onClick={() => onEditClick(tx)}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        className="btn-icon delete"
                        aria-label={`Hapus ${tx.title}`}
                        onClick={() => onDeleteClick(tx)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-list">
            {transactions.map((tx) => (
              <div key={tx.id} className="mobile-item">
                <div className="mobile-item-top">
                  <div>
                    <div className="tx-title">{tx.title}</div>
                    {tx.note && <div className="tx-note">{tx.note}</div>}
                  </div>
                  <div className="mobile-item-right">
                    {tx.proof && (
                      <ProofThumbnail
                        transaction={tx}
                        onPreview={onPreviewProof}
                      />
                    )}
                    <span
                      className={`tabular-nums ${
                        tx.type === 'income' ? 'amount-income' : 'amount-expense'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'} {formatRupiah(tx.amount)}
                    </span>
                  </div>
                </div>
                <div className="mobile-item-bottom">
                  <div className="mobile-meta">
                    <span className="category-pill">{tx.category}</span>
                    <span>{formatDateID(tx.date)}</span>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn-icon edit"
                      aria-label={`Edit ${tx.title}`}
                      onClick={() => onEditClick(tx)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn-icon delete"
                      aria-label={`Hapus ${tx.title}`}
                      onClick={() => onDeleteClick(tx)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {totalItems > 0 && (
        <div className="pagination-bar">
          <div className="pagination-info">
            <span>
              Menampilkan <strong>{startItem}–{endItem}</strong> dari{' '}
              <strong>{totalItems}</strong> transaksi
            </span>
            <select
              className="per-page-select"
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            >
              <option value={5}>5 / hal</option>
              <option value={8}>8 / hal</option>
              <option value={12}>12 / hal</option>
            </select>
          </div>

          <div className="pagination-controls">
            <button
              type="button"
              className="page-btn"
              disabled={safePage === 1}
              onClick={() => onPageChange(Math.max(1, safePage - 1))}
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={`page-btn ${page === safePage ? 'active' : ''}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="page-btn"
              disabled={safePage === totalPages}
              onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
              aria-label="Halaman berikutnya"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
