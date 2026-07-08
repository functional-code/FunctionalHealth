import React from 'react';
import { Activity } from 'lucide-react';

export default function Header({ onOpenSettings }) {
  return (
    <header className="app-header">
      <div className="logo-container">
        <span style={{ 
          background: 'rgba(14, 165, 233, 0.15)',
          border: '1px solid rgba(14, 165, 233, 0.3)',
          color: '#0ea5e9',
          padding: '4px 8px',
          borderRadius: '8px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          width: '32px',
          height: '32px',
          fontSize: '14px',
        }}>
          FD
        </span>
        <span style={{ color: '#ffffff', fontWeight: '800', letterSpacing: '-0.3px' }}>
          Functional<span style={{ color: '#0ea5e9' }}>Detect</span>
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 12px',
          borderRadius: '20px',
          background: 'rgba(16, 185, 129, 0.08)',
          border: '1px solid rgba(16, 185, 129, 0.18)',
          color: '#10b981',
          fontSize: '0.72rem',
          fontWeight: '700',
          letterSpacing: '0.3px',
          textTransform: 'uppercase',
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#10b981',
            display: 'inline-block',
            animation: 'pulse-dot 2s ease-in-out infinite',
          }} />
          AI Active
        </div>
      </div>
    </header>
  );
}
