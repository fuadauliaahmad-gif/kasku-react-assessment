import React from 'react';
import { Search, Filter, Tag, ArrowUpDown, X } from 'lucide-react';

export default function TransactionToolbar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  typeFilter,
  onTypeFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  sortBy,
  onSortByChange,
  categories,
  hasActiveFilters,
  totalItems,
  onResetFilters,
}) {
  return (
    <section className="toolbar-card">
      <div className="toolbar-grid">
        <div className="input-wrap">
          <Search size={16} className="input-icon" />
          <input
            type="text"
            className="control-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari judul, kategori, atau catatan..."
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              aria-label="Hapus pencarian"
              onClick={onClearSearch}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="input-wrap">
          <Filter size={16} className="input-icon" />
          <select
            className="control-input"
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value)}
          >
            <option value="all">Semua Tipe</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
        </div>

        <div className="input-wrap">
          <Tag size={16} className="input-icon" />
          <select
            className="control-input"
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
          >
            <option value="all">Semua Kategori</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="input-wrap">
          <ArrowUpDown size={16} className="input-icon" />
          <select
            className="control-input"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
          >
            <option value="date-desc">Tanggal Terbaru</option>
            <option value="date-asc">Tanggal Terlama</option>
            <option value="amount-desc">Nominal Tertinggi</option>
            <option value="amount-asc">Nominal Terendah</option>
            <option value="title-asc">Judul (A – Z)</option>
            <option value="title-desc">Judul (Z – A)</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="toolbar-meta">
          <span>
            Ditemukan <strong>{totalItems}</strong> transaksi yang sesuai
          </span>
          <button type="button" className="link-btn" onClick={onResetFilters}>
            Reset semua filter
          </button>
        </div>
      )}
    </section>
  );
}
