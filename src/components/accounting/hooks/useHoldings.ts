import { useCallback, useState } from "react";
import { HOLDING_KEY_WEB2, HOLDING_KEY_WEB3 } from "../utils/storageKeys";
import { Holding, PickedAsset, Web2Holding, Web3Holding } from "../types";
import { useSafeAsyncStorage } from "./useSafeAsyncStorage";

export function useHoldings() {
  const storage = useSafeAsyncStorage();
  const [web3, setWeb3] = useState<Web3Holding[]>([]);
  const [web2, setWeb2] = useState<Web2Holding[]>([]);

  const load = useCallback(async () => {
    try {
      const r3 = (await storage.getItem(HOLDING_KEY_WEB3)) || "[]";
      const r2 = (await storage.getItem(HOLDING_KEY_WEB2)) || "[]";
      setWeb3(JSON.parse(r3));
      setWeb2(JSON.parse(r2));
    } catch {
      setWeb3([]), setWeb2([]);
    }
  }, [storage]);

  const addHolding = useCallback(
    async (picked: PickedAsset, mode: "web3" | "web2") => {
      if (mode === "web3" && picked.kind === "web3") {
        const next: Web3Holding = {
          kind: "web3",
          id: `${picked.symbol}_${Date.now()}`,
          name: picked.name,
          symbol: picked.symbol,
          qty: picked.qty,
          unitPrice: picked.unitPrice,
          totalValue: picked.totalValue,
          chainContract: picked.chainContract,
        };
        const list = [...web3, next];
        setWeb3(list);
        await storage.setItem(HOLDING_KEY_WEB3, JSON.stringify(list));
      }
      if (mode === "web2" && picked.kind === "web2") {
        const next: Web2Holding = {
          kind: "web2",
          id: `${picked.name}_${Date.now()}`,
          name: picked.name,
          symbol: picked.symbol,
          qty: picked.qty,
          unitPrice: picked.unitPrice,
          totalValue: picked.totalValue,
          currency: picked.currency,
          template: picked.template,
        };
        const list = [...web2, next];
        setWeb2(list);
        await storage.setItem(HOLDING_KEY_WEB2, JSON.stringify(list));
      }
    },
    [storage, web2, web3],
  );

  const removeHolding = useCallback(
    async (mode: "web3" | "web2", id: string) => {
      if (mode === "web3") {
        const list = web3.filter((i) => i.id !== id);
        setWeb3(list);
        await storage.setItem(HOLDING_KEY_WEB3, JSON.stringify(list));
      } else {
        const list = web2.filter((i) => i.id !== id);
        setWeb2(list);
        await storage.setItem(HOLDING_KEY_WEB2, JSON.stringify(list));
      }
    },
    [storage, web2, web3],
  );

  const sum = (arr: Holding[]) => arr.reduce((s, i) => s + (i.totalValue || 0), 0);

  return { web3, web2, load, addHolding, removeHolding, sum };
}