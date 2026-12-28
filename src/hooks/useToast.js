import { useState, useEffect, useCallback } from 'react';
import { TOAST_DURATION_MS } from '../constants/transactionOptions';

export default function useToast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message, variant = 'success') => {
    setToast({ message, variant });
  }, []);

  return { toast, showToast };
}
