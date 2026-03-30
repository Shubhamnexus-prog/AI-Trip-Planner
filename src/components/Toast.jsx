import { CheckCircle, AlertCircle } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}>
      {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
      <span>{toast.message}</span>
    </div>
  );
}
