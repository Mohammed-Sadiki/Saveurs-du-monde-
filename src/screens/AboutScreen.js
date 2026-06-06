import React, { useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AboutScreen() {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.timing(logoRotate, {
          toValue: 1,
          duration: 15000,
          useNativeDriver: true,
        })
      ),
    ]).start();
  }, []);

  const logoRotation = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.navHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('profile.titleAbout')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <Animated.View style={[styles.mainSection, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {/* Animated App Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoGlowBorder}>
            <Animated.View style={{ transform: [{ rotate: logoRotation }] }}>
              <LinearGradient
                colors={[colors.neon, colors.neonSecondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.logoGradient}
              >
                <Ionicons name="earth" size={54} color="#ffffff" />
              </LinearGradient>
            </Animated.View>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.appName}>{t('home.brand')}</Text>
        <Text style={styles.appTagline}>Cyber-Gastronomy Explorer</Text>

        {/* Description */}
        <View style={styles.descCard}>
          <Text style={styles.descText}>{t('profile.appDesc')}</Text>
        </View>

        {/* Info Rows */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{t('profile.version')}</Text>
            <Text style={styles.infoValue}>2.1.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{t('profile.developer')}</Text>
            <Text style={styles.infoValue}>Sadik</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Stack</Text>
            <Text style={styles.infoValue}>React Native / Expo</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Database</Text>
            <Text style={styles.infoValue}>Supabase Client</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.infoLabel}>API Source</Text>
            <Text style={styles.infoValue}>TheMealDB API</Text>
          </View>
        </View>

        {/* Footer Credit */}
        <Text style={styles.footerText}>
          &copy; {new Date().getFullYear()} {t('home.brand')}. {t('profile.rights')}
        </Text>
      </Animated.View>
    </ScrollView>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    content: {
      paddingHorizontal: 24,
      paddingBottom: 40,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    navHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 40,
    },
    backBtn: {
      padding: 8,
      marginLeft: -8,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.5,
    },
    mainSection: {
      alignItems: 'center',
    },
    logoContainer: {
      marginBottom: 20,
    },
    logoGlowBorder: {
      shadowColor: colors.neon,
      shadowOpacity: 0.6,
      shadowRadius: 25,
      shadowOffset: { width: 0, height: 4 },
      elevation: 15,
    },
    logoGradient: {
      width: 100,
      height: 100,
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.bg,
    },
    appName: {
      fontSize: 26,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.8,
    },
    appTagline: {
      fontSize: 12,
      color: colors.neon,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 2,
      marginTop: 4,
      marginBottom: 30,
    },
    descCard: {
      backgroundColor: colors.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      padding: 20,
      width: '100%',
      marginBottom: 20,
    },
    descText: {
      color: colors.textMuted,
      fontSize: 14,
      lineHeight: 22,
      fontWeight: '600',
      textAlign: 'center',
    },
    infoCard: {
      backgroundColor: colors.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      paddingVertical: 10,
      paddingHorizontal: 20,
      width: '100%',
      marginBottom: 30,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
    },
    infoLabel: {
      color: colors.textMuted,
      fontSize: 14,
      fontWeight: '800',
      letterSpacing: 0.5,
    },
    infoValue: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '700',
    },
    footerText: {
      color: colors.textSubtle,
      fontSize: 11,
      fontWeight: '600',
      marginTop: 10,
    },
  });
}
