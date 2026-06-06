import React, { useMemo, useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Modal,
  Platform,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { Ionicons } from '@expo/vector-icons';
import { getNotificationsStatus, setNotificationsStatus } from '../services/notifications';

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80';

export default function ProfilScreen() {
  const navigation = useNavigation();
  const { user, googleRequestReady, promptGoogleSignIn, signOut } = useAuth();
  const { colors, isDark, mode, setMode } = useTheme();
  const { t, locale, setLocale } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [notifsActives, setNotifsActives] = useState(true);
  const [themeModalVisible, setThemeModalVisible] = useState(false);
  const [langModalVisible, setLangModalVisible] = useState(false);

  useEffect(() => {
    (async () => {
      const status = await getNotificationsStatus();
      setNotifsActives(status);
    })();
  }, []);

  const handleToggleNotifications = async (value) => {
    setNotifsActives(value);
    await setNotificationsStatus(value);
  };

  const themeLabel = useMemo(() => {
    if (mode === 'light') return t('home.themeLight');
    if (mode === 'dark') return t('home.themeDark');
    return t('home.themeSystem');
  }, [mode, t]);

  const langLabel = locale === 'fr' ? 'Français' : 'English';

  const onGoogle = async () => {
    try { await promptGoogleSignIn(); }
    catch (e) { console.warn(e.message ?? String(e)); }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={{ width: 38 }} />
          <Text style={styles.topTitle}>{t('profile.title')}</Text>
          <View style={{ width: 38 }} />
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <LinearGradient
            colors={[colors.neon, colors.neonSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarGradientRing}
          >
            <Image source={{ uri: user?.picture || DEFAULT_AVATAR }} style={styles.avatar} />
          </LinearGradient>

          <Text style={styles.userName}>{user?.name || 'Alexandre'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'alexandre@email.mail'}</Text>

          {user ? (
            <View style={styles.connectedBadge}>
              <Text style={styles.connectedBadgeTxt}>{t('profile.connected')}</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.googleBtn, !googleRequestReady && styles.disabled]}
              onPress={onGoogle}
              disabled={!googleRequestReady}
              activeOpacity={0.8}
            >
              <Text style={styles.googleTxt}>{t('home.google')}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Options */}
        <View style={styles.optionsCard}>

          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('MyInfo')} activeOpacity={0.65}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIconWrap, { backgroundColor: 'rgba(0,229,255,0.12)' }]}>
                <Ionicons name="person-outline" size={18} color={colors.neon} />
              </View>
              <Text style={styles.rowLabel}>{t('profile.myInfo')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textSubtle} />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.row} onPress={() => setThemeModalVisible(true)} activeOpacity={0.65}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIconWrap, { backgroundColor: 'rgba(200,0,240,0.12)' }]}>
                <Ionicons name="moon-outline" size={18} color={colors.neonSecondary} />
              </View>
              <Text style={styles.rowLabel}>{t('profile.theme')}</Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.rowValue}>{themeLabel}</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.textSubtle} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.row} onPress={() => setLangModalVisible(true)} activeOpacity={0.65}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIconWrap, { backgroundColor: 'rgba(0,229,255,0.12)' }]}>
                <Ionicons name="globe-outline" size={18} color={colors.neon} />
              </View>
              <Text style={styles.rowLabel}>{t('profile.lang')}</Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.rowValue}>{locale === 'fr' ? '🇫🇷 ' : '🇺🇸 '}{langLabel}</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.textSubtle} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('ShoppingList')} activeOpacity={0.65}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIconWrap, { backgroundColor: 'rgba(0,229,255,0.12)' }]}>
                <Ionicons name="cart-outline" size={18} color={colors.neon} />
              </View>
              <Text style={styles.rowLabel}>Liste de courses</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textSubtle} />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIconWrap, { backgroundColor: 'rgba(0,229,255,0.12)' }]}>
                <Ionicons name="notifications-outline" size={18} color={colors.neon} />
              </View>
              <Text style={styles.rowLabel}>{t('profile.notifs')}</Text>
            </View>
            <Switch
              value={notifsActives}
              onValueChange={handleToggleNotifications}
              trackColor={{ false: colors.card, true: '#0099cc' }}
              thumbColor={'#ffffff'}
              ios_backgroundColor={colors.card}
            />
          </View>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={[styles.row, { borderBottomWidth: 0 }]} onPress={() => navigation.navigate('About')} activeOpacity={0.65}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIconWrap, { backgroundColor: 'rgba(200,0,240,0.12)' }]}>
                <Ionicons name="information-circle-outline" size={18} color={colors.neonSecondary} />
              </View>
              <Text style={styles.rowLabel}>{t('profile.about')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textSubtle} />
          </TouchableOpacity>

        </View>

        {/* Déconnexion */}
        {user && (
          <TouchableOpacity style={styles.logoutBtn} onPress={signOut} activeOpacity={0.8}>
            <Text style={styles.logoutTxt}>{t('profile.logout')}</Text>
          </TouchableOpacity>
        )}

      </ScrollView>

      {/* Theme Modal */}
      <Modal animationType="fade" transparent visible={themeModalVisible} onRequestClose={() => setThemeModalVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setThemeModalVisible(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t('home.appearance')}</Text>
            {[
              { key: 'light', label: t('home.themeLight') },
              { key: 'dark', label: t('home.themeDark') },
              { key: 'system', label: t('home.themeSystem') },
            ].map((item, i, arr) => (
              <TouchableOpacity
                key={item.key}
                style={[styles.modalRow, i === arr.length - 1 && { borderBottomWidth: 0 }]}
                onPress={() => { setMode(item.key); setThemeModalVisible(false); }}
                activeOpacity={0.7}
              >
                <Text style={[styles.modalRowTxt, mode === item.key && styles.modalRowTxtActive]}>{item.label}</Text>
                {mode === item.key && <Ionicons name="checkmark-circle" size={20} color={colors.neon} />}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Language Modal */}
      <Modal animationType="fade" transparent visible={langModalVisible} onRequestClose={() => setLangModalVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setLangModalVisible(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t('home.language')}</Text>
            {[
              { key: 'fr', label: '🇫🇷 Français' },
              { key: 'en', label: '🇺🇸 English' },
            ].map((item, i, arr) => (
              <TouchableOpacity
                key={item.key}
                style={[styles.modalRow, i === arr.length - 1 && { borderBottomWidth: 0 }]}
                onPress={() => { setLocale(item.key); setLangModalVisible(false); }}
                activeOpacity={0.7}
              >
                <Text style={[styles.modalRowTxt, locale === item.key && styles.modalRowTxtActive]}>{item.label}</Text>
                {locale === item.key && <Ionicons name="checkmark-circle" size={20} color={colors.neon} />}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    container: { flex: 1 },
    content: { paddingHorizontal: 22, paddingBottom: 48 },

    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8,
      marginBottom: 28,
    },
    topIconBtn: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      justifyContent: 'center',
      alignItems: 'center',
    },
    topTitle: {
      fontSize: 18,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.4,
    },

    avatarSection: {
      alignItems: 'center',
      marginBottom: 32,
    },
    avatarGradientRing: {
      width: 108,
      height: 108,
      borderRadius: 54,
      padding: 3,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.neon,
      shadowOpacity: 0.6,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 0 },
      elevation: 12,
      marginBottom: 16,
    },
    avatar: {
      width: 102,
      height: 102,
      borderRadius: 51,
      borderWidth: 2,
      borderColor: colors.bg,
    },
    userName: {
      fontSize: 22,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.3,
    },
    userEmail: {
      fontSize: 13,
      color: colors.textMuted,
      marginTop: 4,
      marginBottom: 16,
    },
    connectedBadge: {
      borderWidth: 1.5,
      borderColor: colors.neonSecondary,
      backgroundColor: 'rgba(200,0,240,0.08)',
      paddingVertical: 8,
      paddingHorizontal: 22,
      borderRadius: 24,
    },
    connectedBadgeTxt: {
      color: colors.neonSecondary,
      fontSize: 13,
      fontWeight: '800',
      letterSpacing: 0.3,
    },
    googleBtn: {
      backgroundColor: colors.neon,
      paddingVertical: 12,
      paddingHorizontal: 28,
      borderRadius: 14,
    },
    googleTxt: {
      color: colors.bg,
      fontWeight: '900',
      fontSize: 14,
    },
    disabled: { opacity: 0.45 },

    optionsCard: {
      backgroundColor: colors.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      marginBottom: 24,
      overflow: 'hidden',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 15,
      paddingHorizontal: 18,
    },
    rowDivider: {
      height: 1,
      backgroundColor: colors.borderSubtle,
      marginHorizontal: 18,
    },
    rowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowIconWrap: {
      width: 34,
      height: 34,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 14,
    },
    rowLabel: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '700',
    },
    rowRight: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowValue: {
      color: colors.textMuted,
      fontSize: 13,
      fontWeight: '600',
      marginRight: 8,
    },

    logoutBtn: {
      borderWidth: 1.5,
      borderColor: colors.danger,
      paddingVertical: 15,
      borderRadius: 16,
      alignItems: 'center',
      backgroundColor: 'rgba(255,51,102,0.06)',
    },
    logoutTxt: {
      color: colors.danger,
      fontWeight: '800',
      fontSize: 15,
      letterSpacing: 0.3,
    },

    // Modals
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.78)',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 28,
    },
    modalCard: {
      backgroundColor: colors.bgElevated,
      borderRadius: 22,
      borderWidth: 1.5,
      borderColor: colors.borderStrong,
      width: '100%',
      paddingVertical: 8,
      paddingHorizontal: 20,
      shadowColor: colors.neon,
      shadowOpacity: 0.3,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 4 },
      elevation: 12,
    },
    modalTitle: {
      fontSize: 17,
      fontWeight: '900',
      color: colors.text,
      textAlign: 'center',
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
      marginBottom: 4,
    },
    modalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
    },
    modalRowTxt: {
      color: colors.textMuted,
      fontSize: 15,
      fontWeight: '700',
    },
    modalRowTxtActive: {
      color: colors.neon,
      fontWeight: '800',
    },
  });
}
