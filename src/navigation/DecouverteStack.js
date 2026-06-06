import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CuisinesScreen from '../screens/CuisinesScreen';
import PlatsScreen from '../screens/PlatsScreen';
import MealDetailScreen from '../screens/MealDetailScreen';
import CookingModeScreen from '../screens/CookingModeScreen';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';

const Stack = createNativeStackNavigator();

export default function DecouverteStack() {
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
        name="CuisinesList"
        component={CuisinesScreen}
        options={{ title: t('nav.cuisines') }}
      />
      <Stack.Screen
        name="Plats"
        component={PlatsScreen}
        options={{ title: t('nav.dishes') }}
      />
      <Stack.Screen
        name="MealDetail"
        component={MealDetailScreen}
        options={{ title: t('nav.detail') }}
      />
      <Stack.Screen
        name="CookingMode"
        component={CookingModeScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
