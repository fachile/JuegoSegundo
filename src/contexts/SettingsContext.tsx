import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { Language, translations, TranslationKey } from '@/i18n/translations';

interface SettingsState {
  soundEnabled: boolean;
  volume: number;
  vibrationEnabled: boolean;
  language: Language;
}

interface SettingsContextValue extends SettingsState {
  setSoundEnabled: (v: boolean) => void;
  setVolume: (v: number) => void;
  setVibrationEnabled: (v: boolean) => void;
  setLanguage: (v: Language) => void;
  t: (key: TranslationKey) => string;
  vibrate: (pattern?: number | number[]) => void;
}

const STORAGE_KEY = 'timing.settings.v1';

const DEFAULTS: SettingsState = {
  soundEnabled: true,
  volume: 0.8,
  vibrationEnabled: true,
  language: 'es',
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

const loadSettings = (): SettingsState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULTS, ...parsed };
  } catch {
    return DEFAULTS;
  }
};

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<SettingsState>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadSettings());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, hydrated]);

  const setSoundEnabled = useCallback((v: boolean) => setState(s => ({ ...s, soundEnabled: v })), []);
  const setVolume = useCallback((v: number) => setState(s => ({ ...s, volume: Math.max(0, Math.min(1, v)) })), []);
  const setVibrationEnabled = useCallback((v: boolean) => setState(s => ({ ...s, vibrationEnabled: v })), []);
  const setLanguage = useCallback((v: Language) => setState(s => ({ ...s, language: v })), []);

  const t = useCallback(
    (key: TranslationKey) => translations[state.language][key] ?? key,
    [state.language]
  );

  const vibrate = useCallback(
    (pattern: number | number[] = 30) => {
      if (!state.vibrationEnabled) return;
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(pattern);
      }
    },
    [state.vibrationEnabled]
  );

  const value: SettingsContextValue = {
    ...state,
    setSoundEnabled,
    setVolume,
    setVibrationEnabled,
    setLanguage,
    t,
    vibrate,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
};
