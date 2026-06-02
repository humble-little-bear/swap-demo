import { useState } from 'react';
import { TOKENS, type Token } from '../types';

interface TokenSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (token: Token) => void;
  excludeToken?: Token | null;
}

export function TokenSelector({ isOpen, onClose, onSelect, excludeToken }: TokenSelectorProps) {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filtered = TOKENS.filter(
    (t) =>
      t.symbol.toLowerCase().includes(search.toLowerCase()) ||
      t.name.toLowerCase().includes(search.toLowerCase())
  ).filter((t) => t.symbol !== excludeToken?.symbol);

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={modalHeaderStyle}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Select a token</h3>
          <button style={closeBtnStyle} onClick={onClose}>
            ✕
          </button>
        </div>
        <input
          style={searchInputStyle}
          placeholder="Search name or paste address"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={tokenListStyle}>
          {filtered.map((token) => (
            <button
              key={token.symbol}
              style={tokenItemStyle}
              onClick={() => {
                onSelect(token);
                setSearch('');
              }}
            >
              <div style={tokenIconStyle}>{token.symbol[0]}</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 600, fontSize: '16px' }}>{token.symbol}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{token.name}</div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No tokens found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.6)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 100,
};

const modalStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  borderRadius: '16px',
  width: '100%',
  maxWidth: '420px',
  maxHeight: '80vh',
  display: 'flex',
  flexDirection: 'column',
  border: '1px solid var(--border-color)',
  overflow: 'hidden',
};

const modalHeaderStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px 20px',
  borderBottom: '1px solid var(--border-color)',
};

const closeBtnStyle: React.CSSProperties = {
  background: 'transparent',
  color: 'var(--text-secondary)',
  fontSize: '18px',
  cursor: 'pointer',
};

const searchInputStyle: React.CSSProperties = {
  margin: '16px 20px',
  padding: '12px 16px',
  borderRadius: '12px',
  backgroundColor: 'var(--bg-input)',
  border: '1px solid var(--border-color)',
  color: 'var(--text-primary)',
  fontSize: '16px',
};

const tokenListStyle: React.CSSProperties = {
  overflowY: 'auto',
  flex: 1,
  padding: '0 8px 8px',
};

const tokenItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  padding: '12px',
  borderRadius: '12px',
  background: 'transparent',
  color: 'var(--text-primary)',
  transition: 'background 0.2s',
};

const tokenIconStyle: React.CSSProperties = {
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: '14px',
  color: '#fff',
};
