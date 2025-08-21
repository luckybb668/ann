// src/lib/storage.ts
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

let mmkv: any = null;
try {
  // 若 @react-native-mmkv 已正确安装，优先用它
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { MMKV } = require('react-native-mmkv');
  mmkv = new MMKV();
} catch (e) {
  // 没装或 iOS/Android 链接还没好，自动回退到 AsyncStorage
}

export const kv = {
  async getString(key: string) {
    if (mmkv) return mmkv.getString(key) ?? null;
    return (await AsyncStorage.getItem(key)) ?? null;
  },
  async setString(key: string, val: string) {
    if (mmkv) return mmkv.set(key, val);
    return AsyncStorage.setItem(key, val);
  },
  async remove(key: string) {
    if (mmkv) return mmkv.delete(key);
    return AsyncStorage.removeItem(key);
  },
};