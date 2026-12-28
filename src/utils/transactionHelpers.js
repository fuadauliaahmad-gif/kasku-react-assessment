import { CATEGORIES } from '../data/seedTransactions';

export const getTodayDateString = () => new Date().toISOString().slice(0, 10);

export const getDefaultFormData = () => ({
  title: '',
  type: 'expense',
  category: CATEGORIES.expense[0],
  amount: '',
  date: getTodayDateString(),
  note: '',
  proof: null,
});

export const createTransactionPayload = (formData) => ({
  title: formData.title.trim(),
  type: formData.type,
  category: formData.category,
  amount: Math.round(Number(formData.amount)),
  date: formData.date,
  note: formData.note.trim(),
  proof: formData.proof,
});

export const calculateSummary = (transactions) => {
  return transactions.reduce(
    (acc, tx) => {
      if (tx.type === 'income') acc.income += tx.amount;
      else acc.expense += tx.amount;
      acc.balance = acc.income - acc.expense;
      return acc;
    },
    { income: 0, expense: 0, balance: 0 }
  );
};

export const filterTransactions = (
  transactions,
  { searchQuery, typeFilter, categoryFilter }
) => {
  const query = searchQuery.trim().toLowerCase();

  return transactions.filter((tx) => {
    const matchesSearch =
      !query ||
      tx.title.toLowerCase().includes(query) ||
      (tx.note && tx.note.toLowerCase().includes(query)) ||
      tx.category.toLowerCase().includes(query);
    const matchesType = typeFilter === 'all' || tx.type === typeFilter;
    const matchesCategory =
      categoryFilter === 'all' || tx.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });
};

export const sortTransactions = (transactions, sortBy) => {
  return [...transactions].sort((a, b) => {
    switch (sortBy) {
      case 'date-asc':
        return a.date.localeCompare(b.date);
      case 'date-desc':
        return b.date.localeCompare(a.date);
      case 'amount-desc':
        return b.amount - a.amount;
      case 'amount-asc':
        return a.amount - b.amount;
      case 'title-asc':
        return a.title.localeCompare(b.title, 'id');
      case 'title-desc':
        return b.title.localeCompare(a.title, 'id');
      default:
        return 0;
    }
  });
};
