export type TxType = "income" | "expense";
export type Tx = {
  id: string;
  type: TxType;
  amount: number;
  categoryId: string;
  note?: string;
  date: string;
  time: string;
  createdAt: string;
};

export type HoldingBase = { id: string; name: string; totalValue: number };
export type Web3Holding = HoldingBase & { kind: "web3" };
export type Web2Holding = HoldingBase & {
  kind: "web2";
  template: "stock" | "cash" | "fund" | "savings" | "bond" | "custom";
};

export type Prefs = {
  privacyMode: boolean;
  language: "zh-CN" | "en-US";
  currency: "CNY" | "USD" | "EUR";
  notifications: { push: boolean; sound: boolean; haptics: boolean };
  theme?: "light" | "dark" | "system";
  biometricLock?: boolean;
  analyticsOptIn?: boolean;
};

export const defaultPrefs: Prefs = {
  privacyMode: false,
  language: "zh-CN",
  currency: "CNY",
  notifications: { push: true, sound: true, haptics: true },
  theme: "system",
  biometricLock: false,
  analyticsOptIn: true,
};

export const CAT_NAME: Record<string, string> = {
  food: "餐饮",
  transport: "交通",
  shopping: "购物",
  housing: "住房",
  coffee: "咖啡",
  entertainment: "娱乐",
  medical: "医疗",
  education: "教育",
  utilities: "水电费",
  clothes: "服装",
  travel: "旅行",
  fitness: "健身",
  beauty: "美容",
  devices: "数码产品",
  insurance: "保险",
  pets: "宠物",
  gifts: "礼品",
  charity: "慈善",
  other: "其他",
  salary: "工资",
  parttime: "兼职",
  investment: "投资",
  bonus: "奖金",
  sidebusiness: "生意收入",
  other_income: "其他收入",
};