export type TxType = "income" | "expense";
export type TabKey = "expense" | "web3" | "web2";
export type Currency = "¥ 人民币" | "$ 美元" | "€ 欧元";

export type Tx = {
  id: string;
  type: TxType;
  amount: number;
  categoryId: string;
  note?: string;
  date: string;  // YYYY/MM/DD
  time: string;  // HH:mm
  createdAt: string;
};

export type HoldingBase = {
  id: string;
  name: string;
  symbol?: string;
  qty?: number;
  unitPrice?: number;
  totalValue: number;
  currency?: Currency;
};

export type Web3Holding = HoldingBase & {
  kind: "web3";
  chainContract?: string;
};

export type Web2Holding = HoldingBase & {
  kind: "web2";
  template: "stock" | "cash" | "savings" | "fund" | "bond" | "custom";
};

export type Holding = Web3Holding | Web2Holding;

export type PickedAsset =
  | ({ kind: "web3"; id: string; name: string; symbol: string; unitPrice: number; qty: number; totalValue: number; chainContract?: string; })
  | ({ kind: "web2"; template: "stock" | "cash" | "savings" | "fund" | "bond" | "custom"; name: string; symbol?: string; unitPrice?: number; qty?: number; currency: Currency; totalValue: number; });