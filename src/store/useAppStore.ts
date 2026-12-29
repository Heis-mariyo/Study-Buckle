import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';

interface AppState {
  // State Variables
  scrolled: boolean;
  mobileMenuOpen: boolean;
  appMode: boolean;
  uploading: boolean;
  processing: boolean;
  resultsReady: boolean;
  activeTab: string;
  theme: ThemeMode;

  // Actions
  setScrolled: (isScrolled: boolean) => void;
  setMobileMenuOpen: (isOpen: boolean) => void;
  startApp: () => void;
  resetApp: () => void;
  setActiveTab: (tab: string) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  initTheme: () => void;

  // Complex Actions
  handleUpload: () => void;
}

const applyThemeToDom = (theme: ThemeMode) => {
  if (typeof document === 'undefined') return;
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  try {
    localStorage.setItem('study-buckle-theme', theme);
  } catch {
    // Ignore storage errors in restricted contexts
  }
};

export const useAppStore = create<AppState>((set, get) => ({
  // Initial State
  scrolled: false,
  mobileMenuOpen: false,
  appMode: false,
  uploading: false,
  processing: false,
  resultsReady: false,
  activeTab: 'questions',
  theme: 'light',

  // Simple Setters
  setScrolled: (scrolled) => set({ scrolled }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setActiveTab: (activeTab) => set({ activeTab }),

  setTheme: (theme) => {
    applyThemeToDom(theme);
    set({ theme });
  },

  toggleTheme: () => {
    const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
    applyThemeToDom(next);
    set({ theme: next });
  },

  initTheme: () => {
    if (typeof document === 'undefined') return;
    const isDark = document.documentElement.classList.contains('dark');
    set({ theme: isDark ? 'dark' : 'light' });
  },

  // Logic Actions
  startApp: () => {
    set({ appMode: true });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  resetApp: () =>
    set({
      resultsReady: false,
      appMode: false,
      activeTab: 'questions',
    }),

  handleUpload: () => {
    set({ uploading: true });
    // Simulate upload delay
    setTimeout(() => {
      set({ uploading: false, processing: true });
      // Simulate AI processing
      setTimeout(() => {
        set({ processing: false, resultsReady: true });
      }, 2500);
    }, 1500);
  },
}));
