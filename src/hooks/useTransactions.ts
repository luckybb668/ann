// src/hooks/useTransactions.ts
import { useCallback, useMemo, useState } from "react";
import { Tx } from "../types/txn";
import * as txs from "../services/transactions";

export function useTransactions() {
  const [items, setItems] = useState<Tx[]>(() => txs.listTx());

  const refresh = useCallback(() => {
    setItems(txs.listTx());
  }, []);

  const add = useCallback(async (p: Omit<Tx, "id" | "createdAt" | "updatedAt">) => {
    await txs.addTx(p);
    refresh();
  }, [refresh]);

  const update = useCallback(async (id: string, patch: Partial<Tx>) => {
    await txs.updateTx(id, patch);
    refresh();
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    await txs.removeTx(id);
    refresh();
  }, [refresh]);

  return useMemo(() => ({ items, refresh, add, update, remove }), [items, refresh, add, update, remove]);
}