import { STORAGE_KEY } from '../constants/transactionOptions';
import { SEED_TRANSACTIONS } from '../data/seedTransactions';

export const loadTransactionsFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_TRANSACTIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_TRANSACTIONS;
  } catch {
    return SEED_TRANSACTIONS;
  }
};

export const saveTransactionsToStorage = (transactions) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Penyimpanan lokal penuh. Hapus beberapa bukti atau gunakan file lebih kecil.',
    };
  }
};
