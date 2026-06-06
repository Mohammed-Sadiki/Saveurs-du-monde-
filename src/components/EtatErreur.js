import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';

export default function EtatErreur({ message, onReessayer }) {
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.glitch}>{'//'}</Text>
      <Text style={styles.title}>{t('common.errorTitle')}</Text>
      <Text style={styles.msg}>{message}</Text>
      {onReessayer ? (
        <TouchableOpacity style={styles.btn} onPress={onReessayer}>
          <Text style={styles.btnTxt}>{t('common.retry')}</Text>
        </TouchableOpacity>
      ) : null}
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
    glitch: {
      color: colors.neonSecondary,
      opacity: 0.5,
      fontSize: 16,
      letterSpacing: 6,
      marginBottom: 8,
    },
    title: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '900',
      marginBottom: 8,
      letterSpacing: 0.5,
    },
    msg: {
      color: colors.textMuted,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 22,
    },
    btn: {
      backgroundColor: colors.accent,
      paddingHorizontal: 28,
      paddingVertical: 12,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: colors.borderStrong,
    },
    btnTxt: {
      color: isDark ? '#0b1020' : '#fff',
      fontWeight: '900',
      letterSpacing: 0.8,
    },
  });
}
