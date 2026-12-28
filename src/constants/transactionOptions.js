export const STORAGE_KEY = 'kasku_transactions_v1';

export const TOAST_DURATION_MS = 3200;

export const DEFAULT_ITEMS_PER_PAGE = 5;
export const ITEMS_PER_PAGE_OPTIONS = [5, 8, 12];

export const DEFAULT_SORT_BY = 'date-desc';

export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Tanggal Terbaru' },
  { value: 'date-asc', label: 'Tanggal Terlama' },
  { value: 'amount-desc', label: 'Nominal Tertinggi' },
  { value: 'amount-asc', label: 'Nominal Terendah' },
  { value: 'title-asc', label: 'Judul (A – Z)' },
  { value: 'title-desc', label: 'Judul (Z – A)' },
];

export const VALIDATION_RULES = {
  MIN_TITLE_LENGTH: 3,
  MAX_TITLE_LENGTH: 60,
  MAX_AMOUNT: 1000000000,
  MAX_NOTE_LENGTH: 120,
};
