import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import AccueilScreen from '../screens/AccueilScreen';
import DecouverteStack from './DecouverteStack';
import FavorisScreen from '../screens/FavorisScreen';
import ProfilStack from './ProfilStack';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { colors } = useTheme();
  const { t, locale } = useI18n();

  const tabIcon = (focused, filled, outline, color, size) => (
    <View
      style={focused ? {
        shadowColor: color,
        shadowOpacity: 1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 0 },
        elevation: 8,
      } : null}
    >
      <Ionicons name={focused ? filled : outline} color={color} size={size} />
    </View>
  );

  return (
    <Tab.Navigator
      key={locale}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.borderSubtle,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarActiveTintColor: colors.neon,
        tabBarInactiveTintColor: colors.textSubtle,
        tabBarLabelStyle: {
          fontWeight: '700',
          fontSize: 10,
          letterSpacing: 0.4,
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="AccueilTab"
        component={AccueilScreen}
        options={{
          tabBarLabel: t('tabs.home'),
          tabBarIcon: ({ color, size, focused }) =>
            tabIcon(focused, 'home', 'home-outline', color, size),
        }}
      />
      <Tab.Screen
        name="Decouverte"
        component={DecouverteStack}
        options={{
          tabBarLabel: t('tabs.cuisines'),
          tabBarIcon: ({ color, size, focused }) =>
            tabIcon(focused, 'earth', 'earth-outline', color, size),
        }}
      />
      <Tab.Screen
        name="FavorisTab"
        component={FavorisScreen}
        options={{
          tabBarLabel: t('tabs.favoris'),
          tabBarIcon: ({ color, size, focused }) =>
            tabIcon(focused, 'heart', 'heart-outline', color, size),
        }}
      />
      <Tab.Screen
        name="ProfilTab"
        component={ProfilStack}
        options={{
          tabBarLabel: t('profile.title'),
          tabBarIcon: ({ color, size, focused }) =>
            tabIcon(focused, 'person', 'person-outline', color, size),
        }}
      />
    </Tab.Navigator>
  );
}
