import { useState, useCallback } from 'react';
import { TOKENS, type Token } from '../types';
import { TokenSelector } from './TokenSelector';

function TokenInput({
  label,
  token,
  amount,
  onAmountChange,
  onSelectToken,
  balance,
}: {
  label: string;
  token: Token;
  amount: string;
  onAmountChange?: (v: string) => void;
  onSelectToken: () => void;
  balance?: string;
}) {
  return (
    <div style={inputContainerStyle}>
      <div style={inputHeaderStyle}>
        <span style={labelStyle}>{label}</span>
        {balance && <span style={balanceStyle}>Balance: {balance}</span>}
      </div>
      <div style={inputRowStyle}>
        <input
          style={amountInputStyle}
          type="text"
          inputMode="decimal"
          placeholder="0"
          value={amount}
          onChange={(e) => onAmountChange?.(e.target.value)}
          readOnly={!onAmountChange}
        />
        <button style={tokenButtonStyle} onClick={onSelectToken}>
          <span style={tokenIconSmallStyle}>{token.symbol[0]}</span>
          <span style={{ fontWeight: 600 }}>{token.symbol}</span>
          <span style={{ fontSize: '12px', marginLeft: '4px' }}>▼</span>
        </button>
      </div>
      {balance && (
        <div style={{ textAlign: 'right', marginTop: '4px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            ~${(parseFloat(amount || '0') * 0.42).toFixed(2)}
          </span>
        </div>
      )}
    </div>
  );
}

export function SwapCard() {
  const [fromToken, setFromToken] = useState<Token>(TOKENS[0]);
  const [toToken, setToToken] = useState<Token>(TOKENS[1]);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectingFor, setSelectingFor] = useState<'from' | 'to'>('from');

  const handleFromAmountChange = useCallback(
    (v: string) => {
      setFromAmount(v);
      // Mock exchange rate: 1 CKB = 0.0042 USDC
      const rate = 0.0042;
      const num = parseFloat(v);
      setToAmount(num ? (num * rate).toFixed(6) : '');
    },
    []
  );

  const handleSwapTokens = useCallback(() => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  }, [fromToken, toToken, fromAmount, toAmount]);

  const openSelector = (forSide: 'from' | 'to') => {
    setSelectingFor(forSide);
    setSelectorOpen(true);
  };

  const handleSelectToken = (token: Token) => {
    if (selectingFor === 'from') {
      if (token.symbol === toToken.symbol) {
        setToToken(fromToken);
      }
      setFromToken(token);
    } else {
      if (token.symbol === fromToken.symbol) {
        setFromToken(toToken);
      }
      setToToken(token);
    }
    setSelectorOpen(false);
  };

  const exchangeRate = fromAmount && toAmount
    ? `1 ${fromToken.symbol} ≈ ${(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(6)} ${toToken.symbol}`
    : `1 ${fromToken.symbol} ≈ 0.004200 ${toToken.symbol}`;

  const isReady = parseFloat(fromAmount) > 0;

  return (
    <div style={cardStyle}>
      <div style={cardHeaderStyle}>
        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>Swap</h2>
        <button style={settingsBtnStyle}>⚙</button>
      </div>

      <TokenInput
        label="Sell"
        token={fromToken}
        amount={fromAmount}
        onAmountChange={handleFromAmountChange}
        onSelectToken={() => openSelector('from')}
        balance="1,240.50"
      />

      <div style={swapDividerStyle}>
        <button style={swapArrowStyle} onClick={handleSwapTokens}>
          ↕
        </button>
      </div>

      <TokenInput
        label="Buy"
        token={toToken}
        amount={toAmount}
        onSelectToken={() => openSelector('to')}
        balance="0.00"
      />

      <div style={rateInfoStyle}>
        <div style={rateRowStyle}>
          <span style={rateLabelStyle}>Exchange rate</span>
          <span style={rateValueStyle}>{exchangeRate}</span>
        </div>
        <div style={rateRowStyle}>
          <span style={rateLabelStyle}>Network fee</span>
          <span style={rateValueStyle}>~0.001 CKB</span>
        </div>
        <div style={rateRowStyle}>
          <span style={rateLabelStyle}>Price impact</span>
          <span style={{ ...rateValueStyle, color: 'var(--success)' }}>&lt; 0.01%</span>
        </div>
      </div>

      <button
        style={{
          ...swapButtonStyle,
          background: isReady ? 'var(--accent)' : 'var(--bg-hover)',
          color: isReady ? '#fff' : 'var(--text-muted)',
          cursor: isReady ? 'pointer' : 'not-allowed',
        }}
        disabled={!isReady}
      >
        {isReady ? 'Swap' : 'Enter an amount'}
      </button>

      <TokenSelector
        isOpen={selectorOpen}
        onClose={() => setSelectorOpen(false)}
        onSelect={handleSelectToken}
        excludeToken={selectingFor === 'from' ? toToken : fromToken}
      />
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  borderRadius: '24px',
  border: '1px solid var(--border-color)',
  padding: '16px',
  width: '100%',
  maxWidth: '480px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
};

const cardHeaderStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '4px 4px 12px',
};

const settingsBtnStyle: React.CSSProperties = {
  background: 'transparent',
  color: 'var(--text-secondary)',
  fontSize: '18px',
  padding: '4px',
};

const inputContainerStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-input)',
  borderRadius: '16px',
  padding: '16px',
  border: '1px solid var(--border-color)',
};

const inputHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '8px',
};

const labelStyle: React.CSSProperties = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
  fontWeight: 500,
};

const balanceStyle: React.CSSProperties = {
  fontSize: '12px',
  color: 'var(--text-muted)',
};

const inputRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
};

const amountInputStyle: React.CSSProperties = {
  flex: 1,
  fontSize: '28px',
  fontWeight: 500,
  color: 'var(--text-primary)',
  minWidth: 0,
};

const tokenButtonStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  backgroundColor: 'var(--bg-hover)',
  color: 'var(--text-primary)',
  padding: '8px 12px',
  borderRadius: '16px',
  fontSize: '16px',
  border: '1px solid var(--border-color)',
  whiteSpace: 'nowrap',
};

const tokenIconSmallStyle: React.CSSProperties = {
  width: '24px',
  height: '24px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: '10px',
  color: '#fff',
};

const swapDividerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  position: 'relative',
  margin: '-10px 0',
  zIndex: 2,
};

const swapArrowStyle: React.CSSProperties = {
  width: '36px',
  height: '36px',
  borderRadius: '10px',
  backgroundColor: 'var(--bg-hover)',
  color: 'var(--text-primary)',
  border: '3px solid var(--bg-card)',
  fontSize: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.2s, background 0.2s',
};

const rateInfoStyle: React.CSSProperties = {
  padding: '12px 4px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const rateRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '14px',
};

const rateLabelStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
};

const rateValueStyle: React.CSSProperties = {
  color: 'var(--text-primary)',
  fontWeight: 500,
};

const swapButtonStyle: React.CSSProperties = {
  width: '100%',
  padding: '16px',
  borderRadius: '16px',
  fontSize: '18px',
  fontWeight: 600,
  marginTop: '4px',
  transition: 'background 0.2s',
};
