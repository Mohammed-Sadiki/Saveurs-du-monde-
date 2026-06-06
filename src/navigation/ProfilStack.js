import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfilScreen from '../screens/ProfilScreen';
import MyInfoScreen from '../screens/MyInfoScreen';
import AboutScreen from '../screens/AboutScreen';
import ShoppingListScreen from '../screens/ShoppingListScreen';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';

const Stack = createNativeStackNavigator();

export default function ProfilStack() {
  const { colors } = useTheme();
  const { t, locale } = useI18n();

  return (
    <Stack.Navigator
      key={locale}
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.cardSolid,
          borderBottomWidth: 1,
          borderBottomColor: colors.borderSubtle,
        },
        headerTintColor: colors.neon,
        headerTitleStyle: {
          fontWeight: '800',
          letterSpacing: 0.5,
          color: colors.text,
        },
        contentStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Profil"
        component={ProfilScreen}
        options={{ title: t('nav.profile'), headerShown: false }}
      />
      <Stack.Screen
        name="MyInfo"
        component={MyInfoScreen}
        options={{ title: t('profile.myInfo'), headerShown: false }}
      />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{ title: t('profile.about'), headerShown: false }}
      />
      <Stack.Screen
        name="ShoppingList"
        component={ShoppingListScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
