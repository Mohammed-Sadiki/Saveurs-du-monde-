import { DarkTheme, DefaultTheme } from '@react-navigation/native';

/**
 * Palettes « futuristes » : néons, bords lumineux, contrastes nets.
 */
export function getFuturisticColors(isDark) {
  if (isDark) {
    return {
      bg: '#050510',
      bgElevated: '#0c0d1e',
      card: '#0f1122',
      cardSolid: '#141628',
      text: '#f0f2ff',
      textMuted: '#8890b8',
      textSubtle: '#50567a',
      accent: '#00e5ff',
      neon: '#00e5ff',
      neonSecondary: '#c800f0',
      borderSubtle: 'rgba(0,229,255,0.14)',
      borderStrong: 'rgba(200,0,240,0.35)',
      glow: 'rgba(0,229,255,0.4)',
      googleBtnBg: '#f0f2ff',
      googleBtnText: '#050510',
      tabBar: '#07080f',
      danger: '#ff3366',
    };
  }
  return {
    bg: '#dceafe',
    bgElevated: '#edf5ff',
    card: 'rgba(255,255,255,0.92)',
    cardSolid: '#ffffff',
    text: '#071225',
    textMuted: 'rgba(7,18,37,0.68)',
    textSubtle: 'rgba(7,18,37,0.45)',
    accent: '#0369a1',
    neon: '#0284c7',
    neonSecondary: '#7c3aed',
    borderSubtle: 'rgba(2,132,199,0.28)',
    borderStrong: 'rgba(124,58,237,0.35)',
    glow: 'rgba(2,132,199,0.25)',
    googleBtnBg: '#071225',
    googleBtnText: '#f8fafc',
    tabBar: '#cfe8ff',
    danger: '#be123c',
  };
}

export function buildNavTheme(colors, isDark) {
  const base = isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.accent,
      background: colors.bg,
      card: colors.cardSolid,
      text: colors.text,
      border: colors.borderSubtle,
      notification: colors.neonSecondary,
    },
  };
}
