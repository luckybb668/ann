export type Tx = {
  id?: string;
  type: 'income' | 'expense';
  amount: number;
  categoryId?: string | null;
  note?: string;
  date: string;   // YYYY-MM-DD
  time?: string;  // HH:mm
  createdAt?: string;
};

export type Web2Holding = {
  id?: string;
  name: string;
  account_type?: string;
  totalValue: number;
  currency: string;
  meta?: any;
  createdAt?: string;
  updatedAt?: string;
};

export type Web3Holding = {
  id?: string;
  chain?: string;
  address?: string;
  totalValue: number;
  currency: string;
  meta?: any;
  createdAt?: string;
  updatedAt?: string;
};

export type Prefs = {
  theme: 'light' | 'dark' | 'system';
  language: 'zh-CN' | 'en-US' | string;
  currency: 'CNY' | 'USD' | 'EUR' | string;
  privacyMode?: boolean;
  biometricLock?: boolean;
  analyticsOptIn?: boolean;
  notifications: { push?: boolean; sound?: boolean; haptics?: boolean };
  vip?: { enabled?: boolean; expireAt?: string };
};