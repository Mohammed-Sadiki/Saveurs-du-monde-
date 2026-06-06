import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { installerEcouteursNotifications } from '../services/notifications';
import AppNavigator from './AppNavigator';
import { navigationRef } from './navigationRef';

export default function RootNavigation() {
  const { navTheme, isDark, colors, ready: themeReady } = useTheme();
  const { ready: i18nReady } = useI18n();

  useEffect(() => {
    if (!themeReady || !i18nReady) return undefined;
    return installerEcouteursNotifications(navigationRef);
  }, [themeReady, i18nReady]);

  if (!themeReady || !i18nReady) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.bg,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color={colors.neon} />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef} theme={navTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
    </NavigationContainer>
  );
}
