import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFuturisticColors, buildNavTheme } from '../theme/palettes';

const STORAGE_KEY = '@saveurs_theme_mode';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState('system');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const v = await AsyncStorage.getItem(STORAGE_KEY);
        if (v === 'light' || v === 'dark' || v === 'system') {
          setModeState(v);
        }
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const setMode = useCallback(async (next) => {
    if (next !== 'light' && next !== 'dark' && next !== 'system') return;
    setModeState(next);
    await AsyncStorage.setItem(STORAGE_KEY, next);
  }, []);

  const isDark = useMemo(() => {
    if (mode === 'system') {
      if (systemScheme == null) return true;
      return systemScheme === 'dark';
    }
    return mode === 'dark';
  }, [mode, systemScheme]);

  const colors = useMemo(() => getFuturisticColors(isDark), [isDark]);
  const navTheme = useMemo(
    () => buildNavTheme(colors, isDark),
    [colors, isDark]
  );

  const value = useMemo(
    () => ({
      mode,
      setMode,
      isDark,
      colors,
      ready,
      navTheme,
    }),
    [mode, setMode, isDark, colors, ready, navTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme doit être utilisé dans ThemeProvider');
  return ctx;
}
