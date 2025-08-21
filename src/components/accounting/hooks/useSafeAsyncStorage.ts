// 有 AsyncStorage 用 AsyncStorage；没装时用内存兜底
const memory = new Map<string, string>();

let AS: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  AS = require("@react-native-async-storage/async-storage").default;
} catch {}

export function useSafeAsyncStorage() {
  return {
    async getItem(key: string) {
      if (AS) return (await AS.getItem(key)) as string | null;
      return memory.get(key) ?? null;
    },
    async setItem(key: string, value: string) {
      if (AS) return AS.setItem(key, value);
      memory.set(key, value);
    },
    async removeItem(key: string) {
      if (AS) return AS.removeItem(key);
      memory.delete(key);
    },
  };
}