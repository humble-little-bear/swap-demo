export interface Token {
  symbol: string;
  name: string;
  address: string;
  decimals: number;
  logoUrl?: string;
}

export const TOKENS: Token[] = [
  { symbol: 'CKB', name: 'Nervos CKB', address: '0x000...', decimals: 8 },
  { symbol: 'USDC', name: 'USD Coin', address: '0x001...', decimals: 6 },
  { symbol: 'ETH', name: 'Ethereum', address: '0x002...', decimals: 18 },
  { symbol: 'BTC', name: 'Bitcoin', address: '0x003...', decimals: 8 },
  { symbol: 'DAI', name: 'Dai Stablecoin', address: '0x004...', decimals: 18 },
  { symbol: 'USDT', name: 'Tether USD', address: '0x005...', decimals: 6 },
];
