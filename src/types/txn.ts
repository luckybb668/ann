// src/types/txn.ts
export type TxType = "income" | "expense";

export interface Tx {
  id: string;             // uuid
  type: TxType;           // "income" | "expense"
  amount: number;         // 金额（以主货币计）
  categoryId: string;     // 分类 ID
  note?: string;          // 备注
  date: string;           // 业务日期：YYYY/MM/DD（沿用你项目的格式）
  time?: string;          // 业务时间：HH:mm
  createdAt: string;      // ISO
  updatedAt?: string;     // ISO
  // 可拓展：accountId、currency、tags 等
}