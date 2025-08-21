import { useCallback, useMemo, useState } from "react";
import { STORAGE_KEY } from "../utils/storageKeys";
import { Tx } from "../types";
import { useSafeAsyncStorage } from "./useSafeAsyncStorage";

export function useTransactions() {
  const storage = useSafeAsyncStorage();
  const [list, setList] = useState<Tx[]>([]);

  const load = useCallback(async () => {
    try {
      const raw = (await storage.getItem(STORAGE_KEY)) || "[]";
      setList(JSON.parse(raw));
    } catch {
      setList([]);
    }
  }, [storage]);

  const save = useCallback(
    async (tx: Tx) => {
      const next = [tx, ...list];
      setList(next);
      await storage.setItem(STORAGE_KEY, JSON.stringify(next));
    },
    [list, storage],
  );

  const stats = useMemo(() => {
    let income = 0,
      expense = 0;
    list.forEach((t) => (t.type === "income" ? (income += t.amount) : (expense += t.amount)));
    return { income, expense, net: income - expense };
  }, [list]);

  const sections = useMemo(() => {
    const map: Record<string, Tx[]> = {};
    list.forEach((tx) => {
      const key = tx.date || tx.createdAt.slice(0, 10);
      (map[key] ||= []).push(tx);
    });
    return Object.keys(map)
      .sort((a, b) => (a < b ? 1 : -1))
      .map((k) => ({ title: k, data: map[k] }));
  }, [list]);

  return { list, load, save, setList, stats, sections };
}