import { Shield } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="glass-panel" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '16px 24px',
      margin: '16px',
      position: 'sticky',
      top: '16px',
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Shield size={28} color="var(--accent-color)" />
        <h1 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.5px' }}>Sentinel Dashboard</h1>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ 
          width: '36px', 
          height: '36px', 
          borderRadius: '50%', 
          backgroundColor: 'var(--bg-tertiary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 600,
          fontSize: '14px',
          border: '1px solid var(--border-color)'
        }}>
          SA
        </div>
      </div>
    </nav>
  );
}
