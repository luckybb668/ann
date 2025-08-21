import { create } from 'zustand';

type AppState = {
  language: 'zh' | 'en';
  setLanguage: (lng: 'zh' | 'en') => void;
  isVIP: boolean;
  setVIP: (v: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  language: 'zh',
  setLanguage: (language) => set({ language }),
  isVIP: false,
  setVIP: (isVIP) => set({ isVIP }),
}));