import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-container">
      <div className="toast-card">
        <CheckCircle2 size={20} style={{ color: '#10b981', flexShrink: 0 }} />
        <span>{message}</span>
        <button 
          onClick={onClose} 
          style={{ background: 'transparent', border: 'none', color: '#475569', cursor: 'pointer', marginLeft: '8px' }}
          aria-label="Dismiss notification"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
