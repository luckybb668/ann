// src/storage/assetsStore.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EventEmitter } from 'fbemitter';  // 需要先安装 fbemitter
import type { Asset } from '../types/asset';

const KEY = 'assets:v1';
const emitter = new EventEmitter();

export const getAssets = async (): Promise<Asset[]> => {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
};

export const saveAssets = async (assets: Asset[]) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(assets));
  emitter.emit('change', assets);
};

export const deleteAsset = async (id: string) => {
  const assets = await getAssets();
  const newAssets = assets.filter(a => a.id !== id);
  await saveAssets(newAssets);
};

export const subscribe = (callback: (assets: Asset[]) => void) => {
  const sub = emitter.addListener('change', callback);
  return () => sub.remove();
};