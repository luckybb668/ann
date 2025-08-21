// src/lib/mmkv.ts
import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({ id: 'AssetRadar' });

// 便捷读写封装
export const mmkv = {
  getString: (key: string) => {
    try { return storage.getString(key) ?? null; } catch { return null; }
  },
  setString: (key: string, value: string) => {
    try { storage.set(key, value); } catch {}
  },
  getNumber: (key: string) => {
    try {
      const v = storage.getNumber(key);
      return typeof v === 'number' && !Number.isNaN(v) ? v : null;
    } catch { return null; }
  },
  setNumber: (key: string, value: number) => {
    try { storage.set(key, value); } catch {}
  },
  getBoolean: (key: string) => {
    try {
      const v = storage.getBoolean(key);
      return typeof v === 'boolean' ? v : null;
    } catch { return null; }
  },
  setBoolean: (key: string, value: boolean) => {
    try { storage.set(key, value); } catch {}
  },
  delete: (key: string) => {
    try { storage.delete(key); } catch {}
  },
  clearAll: () => {
    try { storage.clearAll(); } catch {}
  },
};