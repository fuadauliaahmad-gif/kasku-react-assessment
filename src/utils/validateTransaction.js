import { VALIDATION_RULES } from '../constants/transactionOptions';

export const validateTransactionForm = (formData) => {
  const errors = {};
  const trimmedTitle = formData.title.trim();
  const numericAmount = Number(formData.amount);

  if (!trimmedTitle) {
    errors.title = 'Judul transaksi wajib diisi.';
  } else if (trimmedTitle.length < VALIDATION_RULES.MIN_TITLE_LENGTH) {
    errors.title = `Judul minimal ${VALIDATION_RULES.MIN_TITLE_LENGTH} karakter.`;
  } else if (trimmedTitle.length > VALIDATION_RULES.MAX_TITLE_LENGTH) {
    errors.title = `Judul maksimal ${VALIDATION_RULES.MAX_TITLE_LENGTH} karakter.`;
  }

  if (!formData.amount || Number.isNaN(numericAmount)) {
    errors.amount = 'Nominal wajib diisi dengan angka.';
  } else if (numericAmount <= 0) {
    errors.amount = 'Nominal harus lebih besar dari Rp 0.';
  } else if (numericAmount > VALIDATION_RULES.MAX_AMOUNT) {
    errors.amount = 'Nominal terlalu besar (maks. Rp 1 Miliar).';
  }

  if (!formData.date) {
    errors.date = 'Tanggal wajib dipilih.';
  }

  if (formData.note.trim().length > VALIDATION_RULES.MAX_NOTE_LENGTH) {
    errors.note = `Catatan maksimal ${VALIDATION_RULES.MAX_NOTE_LENGTH} karakter.`;
  }

  if (!formData.proof) {
    errors.proof = 'Bukti pembayaran wajib diunggah.';
  }

  return errors;
};
