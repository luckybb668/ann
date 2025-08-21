// src/services/transactions.ts
import { v4 as uuidv4 } from "uuid";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../lib/supabase";
import { kv } from "../lib/mmkv";
import { Tx } from "../types/txn";

const MMK_KEY = "AR_TX";           // 你项目里已使用的 Key
const AS_KEY  = "AR_TX";           // 与现有 Profile/HistoryModal 完全对齐

// 读取本地所有交易（优先 MMKV；为空则尝试从 AsyncStorage 迁移一次）
const readAll = (): Tx[] => {
  try {
    const rawMMKV = kv.getString(MMK_KEY);
    if (rawMMKV && rawMMKV.length > 2) return JSON.parse(rawMMKV) as Tx[];
  } catch {}

  // 回退：尝试从 AsyncStorage 迁移
  try {
    // 注意：这里是同步读取的上下文，所以不能直接 await；做一次同步兜底迁移
    // 方案：异步触发迁移（不阻塞 UI）
    (async () => {
      try {
        const rawAS = await AsyncStorage.getItem(AS_KEY);
        if (rawAS) kv.set(MMK_KEY, rawAS);
      } catch {}
    })();
  } catch {}

  return [];
};

// 同步写入（MMKV + AsyncStorage），保证与旧逻辑互通
const writeAll = async (rows: Tx[]) => {
  const json = JSON.stringify(rows);
  try { kv.set(MMK_KEY, json); } catch {}
  try { await AsyncStorage.setItem(AS_KEY, json); } catch {}
};

// 获取当前登录用户 ID（无登录则返回 null）
const getSessionUserId = async (): Promise<string | null> => {
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.user?.id ?? null;
  } catch {
    return null;
  }
};

// 云端 upsert（不阻塞 UI，可失败；失败不影响本地）
const syncUpsert = async (rows: Tx[]) => {
  const userId = await getSessionUserId();
  if (!userId || rows.length === 0) return;

  await supabase.from("transactions").upsert(
    rows.map((t) => ({
      id: t.id,
      user_id: userId,
      type: t.type,
      amount: t.amount,
      category_id: t.categoryId,
      note: t.note ?? null,
      date: t.date,
      time: t.time ?? null,
      created_at: t.createdAt,
      updated_at: t.updatedAt ?? t.createdAt,
    })),
    { onConflict: "id" }
  );
};

// 云端删除（不阻塞 UI）
const syncDelete = async (ids: string[]) => {
  const userId = await getSessionUserId();
  if (!userId || ids.length === 0) return;
  await supabase.from("transactions").delete().in("id", ids).eq("user_id", userId);
};

/** ===== 对外 API：UI 只需要调用这些 ===== */

// 列表（本地真相）
export const listTx = (): Tx[] => {
  const arr = readAll();
  return arr.sort((a, b) => {
    const ka = `${a.date} ${a.time ?? "00:00"} ${a.createdAt}`;
    const kb = `${b.date} ${b.time ?? "00:00"} ${b.createdAt}`;
    return kb.localeCompare(ka); // 新在前
  });
};

// 新增
export const addTx = async (payload: Omit<Tx, "id" | "createdAt" | "updatedAt">): Promise<Tx> => {
  const next: Tx = {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    ...payload,
  };
  const all = readAll();
  all.push(next);
  await writeAll(all);
  syncUpsert([next]).catch(() => {});
  return next;
};

// 更新
export const updateTx = async (id: string, patch: Partial<Omit<Tx, "id" | "createdAt">>): Promise<Tx | null> => {
  const all = readAll();
  const idx = all.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  const updated: Tx = { ...all[idx], ...patch, updatedAt: new Date().toISOString() };
  all[idx] = updated;
  await writeAll(all);
  syncUpsert([updated]).catch(() => {});
  return updated;
};

// 删除
export const removeTx = async (id: string): Promise<boolean> => {
  const before = readAll();
  const after = before.filter((t) => t.id !== id);
  await writeAll(after);
  syncDelete([id]).catch(() => {});
  return after.length !== before.length;
};

// 批量替换（用于“导入/恢复备份”）
export const replaceAllTx = async (rows: Tx[]) => {
  await writeAll(rows);
  syncUpsert(rows).catch(() => {});
};