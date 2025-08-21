// src/lib/guest.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
export const KEY_GUEST = 'AR_GUEST';
export async function setGuest(v: boolean) { await AsyncStorage.setItem(KEY_GUEST, v ? '1' : '0'); }
export async function isGuest() { return (await AsyncStorage.getItem(KEY_GUEST)) === '1'; }
export async function clearGuest() { await AsyncStorage.removeItem(KEY_GUEST); }
