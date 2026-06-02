import { ConnectButton, useFiberNode } from '@fiber-pay/react';

export function Header() {
  const fiber = useFiberNode({ network: 'testnet' });

  return (
    <header style={headerStyle}>
      <div style={logoStyle}>
        <div style={logoIconStyle}>⚡</div>
        <span style={{ fontWeight: 700, fontSize: '20px' }}>FiberSwap</span>
      </div>
      <div style={navStyle}>
        <a href="#" style={navLinkStyle}>Swap</a>
        <a href="#" style={navLinkStyle}>Pool</a>
        <a href="#" style={navLinkStyle}>Explore</a>
      </div>
      <ConnectButton
        fiber={fiber}
        strategy="passkey"
        style={connectBtnStyle}
      />
    </header>
  );
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px 24px',
  borderBottom: '1px solid var(--border-color)',
  gap: '16px',
};

const logoStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const logoIconStyle: React.CSSProperties = {
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '18px',
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  gap: '24px',
  flex: 1,
  justifyContent: 'center',
};

const navLinkStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  fontWeight: 500,
  fontSize: '16px',
  transition: 'color 0.2s',
};

const connectBtnStyle: React.CSSProperties = {
  background: 'var(--accent)',
  color: '#fff',
  borderRadius: '12px',
  padding: '10px 18px',
  fontWeight: 600,
  fontSize: '14px',
};
