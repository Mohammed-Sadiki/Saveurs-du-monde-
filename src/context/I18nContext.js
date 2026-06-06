import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { translations } from '../locales/translations';

const STORAGE_KEY = '@saveurs_locale';

const I18nContext = createContext(null);

function pickInitialLocale() {
  const code = Localization.getLocales?.()?.[0]?.languageCode;
  if (code?.toLowerCase().startsWith('fr')) return 'fr';
  return 'en';
}

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, key) => {
    if (acc == null) return undefined;
    return acc[key];
  }, obj);
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(pickInitialLocale);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved === 'fr' || saved === 'en') setLocaleState(saved);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const setLocale = useCallback(async (next) => {
    if (next !== 'fr' && next !== 'en') return;
    setLocaleState(next);
    await AsyncStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    (path) => {
      const fromLocale = resolvePath(translations[locale], path);
      if (typeof fromLocale === 'string') return fromLocale;
      const fallback = resolvePath(translations.fr, path);
      if (typeof fallback === 'string') return fallback;
      return path;
    },
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t, ready }),
    [locale, setLocale, t, ready]
  );

  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n doit être utilisé dans I18nProvider');
  return ctx;
}
