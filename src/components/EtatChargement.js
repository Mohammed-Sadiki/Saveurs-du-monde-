import React, { useMemo } from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';

export default function EtatChargement({ message }) {
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);
  const txt = message ?? t('common.loading');

  return (
    <View style={styles.wrap}>
      <ActivityIndicator size="large" color={colors.neon} />
      <Text style={styles.label}>{'//'}</Text>
      <Text style={styles.txt}>{txt}</Text>
    </View>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    wrap: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
      backgroundColor: colors.bg,
    },
    label: {
      marginTop: 16,
      color: colors.neon,
      opacity: 0.4,
      fontSize: 14,
      letterSpacing: 4,
    },
    txt: {
      marginTop: 4,
      color: colors.textMuted,
      fontSize: 15,
      fontWeight: '600',
      letterSpacing: 0.5,
    },
  });
}
