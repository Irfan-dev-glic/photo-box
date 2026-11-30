import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_FRAMES } from '../data/frames';
import { FrameTemplate, Locale, ThemeMode } from '../types/funcam';

interface AppContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  path: string;
  navigate: (to: string) => void;
  frames: FrameTemplate[];
  refreshFrames: () => Promise<void>;
  incrementFrameUsage: (id: number) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('id');
  const [theme, setThemeState] = useState<ThemeMode>('dark');
  const [path, setPath] = useState<string>(() => window.location.pathname + window.location.search);
  const [frames, setFrames] = useState<FrameTemplate[]>(INITIAL_FRAMES);

  const setTheme = useCallback((t: ThemeMode) => {
    setThemeState(t);
    const root = document.documentElement;
    if (t === 'dark') {
      root.classList.add('dark');
      root.removeAttribute('data-theme');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const refreshFrames = useCallback(async () => {
    try {
      const res = await fetch('/api/frames');
      if (!res.ok) return;
      const data = await res.json();
      const custom: FrameTemplate[] = Array.isArray(data.customFrames) ? data.customFrames : [];
      const overrides: Record<string, number> = data.usageOverrides || {};
      const mergedBase = INITIAL_FRAMES.map((f) => ({
        ...f,
        usageCount: f.usageCount + (overrides[String(f.id)] ?? 0),
      }));
      setFrames([...custom, ...mergedBase]);
    } catch {
      // Keep static fallback if offline
    }
  }, []);

  useEffect(() => {
    refreshFrames();
  }, [refreshFrames]);

  const incrementFrameUsage = useCallback(async (id: number) => {
    setFrames((prev) => prev.map((f) => (f.id === id ? { ...f, usageCount: f.usageCount + 1 } : f)));
    try {
      await fetch(`/api/frames/${id}/use`, { method: 'POST' });
    } catch {
      // ignore network error
    }
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('#')) {
      const targetId = to.slice(1);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
        setPath('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (to.includes('#')) {
      const [basePath, hash] = to.split('#');
      const cleanBase = basePath || '/';
      window.history.pushState({}, '', cleanBase);
      setPath(cleanBase);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }

    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        theme,
        setTheme,
        toggleTheme,
        path,
        navigate,
        frames,
        refreshFrames,
        incrementFrameUsage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
