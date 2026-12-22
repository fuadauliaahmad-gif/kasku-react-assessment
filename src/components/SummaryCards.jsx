import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { formatRupiah } from '../utils/formatters';

export default function SummaryCards({ summary, transactionCount }) {
  return (
    <section className="summary-grid">
      <div className="summary-card">
        <div className="summary-header">
          <span className="summary-label">Saldo Bersih</span>
          <span className="summary-badge neutral">
            <Wallet size={16} />
          </span>
        </div>
        <p
          className={`summary-value tabular-nums ${
            summary.balance < 0 ? 'expense' : ''
          }`}
        >
          {formatRupiah(summary.balance)}
        </p>
        <p className="summary-sub">Dari {transactionCount} transaksi tercatat</p>
      </div>

      <div className="summary-card">
        <div className="summary-header">
          <span className="summary-label">Total Pemasukan</span>
          <span className="summary-badge income">
            <TrendingUp size={16} />
          </span>
        </div>
        <p className="summary-value income tabular-nums">
          {formatRupiah(summary.income)}
        </p>
        <p className="summary-sub">Akumulasi seluruh dana masuk</p>
      </div>

      <div className="summary-card">
        <div className="summary-header">
          <span className="summary-label">Total Pengeluaran</span>
          <span className="summary-badge expense">
            <TrendingDown size={16} />
          </span>
        </div>
        <p className="summary-value expense tabular-nums">
          {formatRupiah(summary.expense)}
        </p>
        <p className="summary-sub">Akumulasi seluruh biaya keluar</p>
      </div>
    </section>
  );
}
