import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className="toast">
      <CheckCircle2
        size={18}
        color={toast.variant === 'info' ? '#d97706' : '#0d9488'}
      />
      <span>{toast.message}</span>
    </div>
  );
}
