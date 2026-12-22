import React from 'react';
import { Wallet, RotateCcw, Plus } from 'lucide-react';

export default function AppHeader({ onResetClick, onAddClick }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-icon">
            <Wallet size={20} />
          </div>
          <div>
            <h1 className="brand-title">KasKu Tracker</h1>
            <p className="brand-subtitle">Manajemen Transaksi Keuangan Pribadi</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetClick}
          >
            <RotateCcw size={16} />
            <span>Reset Demo</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddClick}
          >
            <Plus size={16} />
            <span>Tambah Transaksi</span>
          </button>
        </div>
      </div>
    </header>
  );
}
