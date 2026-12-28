import React from 'react';
import { Search, Filter, Tag, ArrowUpDown, X } from 'lucide-react';
import { SORT_OPTIONS } from '../constants/transactionOptions';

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
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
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
