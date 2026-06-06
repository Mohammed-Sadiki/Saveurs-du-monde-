import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Animated,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80';

export default function MyInfoScreen() {
  const navigation = useNavigation();
  const { user, updateUser } = useAuth();
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  // Initial user values
  const [name, setName] = useState(user?.name || 'Visiteur');
  const [email, setEmail] = useState(user?.email || 'non-connecté@saveurs.com');
  const [picture, setPicture] = useState(user?.picture || DEFAULT_AVATAR);
  const [isFocusedName, setIsFocusedName] = useState(false);
  const [isFocusedEmail, setIsFocusedEmail] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const saveScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const pickImage = async () => {
    // Request permission first
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        t('detail.camDeniedTitle') || 'Permission requise',
        t('detail.contactsDeniedMsg') || 'L’accès aux photos est nécessaire pour changer l’avatar.'
      );
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]?.uri) {
        setPicture(result.assets[0].uri);
      }
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de charger l’image : ' + (e?.message ?? e));
    }
  };

  const handleSave = async () => {
    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim()) {
      Alert.alert('Erreur', t('profile.placeholderName') || 'Le nom est obligatoire');
      return;
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Erreur', t('profile.invalidEmail') || 'Email non valide');
      return;
    }

    // Animate save button click feedback
    Animated.sequence([
      Animated.timing(saveScale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(saveScale, { toValue: 1.05, duration: 100, useNativeDriver: true }),
      Animated.timing(saveScale, { toValue: 1.0, duration: 100, useNativeDriver: true }),
    ]).start();

    try {
      const updatedUser = {
        ...user,
        name: name.trim(),
        email: email.trim(),
        picture,
      };
      await updateUser(updatedUser);
      Alert.alert(
        'Succès',
        t('profile.saveSuccess') || 'Informations enregistrées !',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de sauvegarder : ' + (e?.message ?? e));
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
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
          <Text style={styles.headerTitle}>{t('profile.myInfo')}</Text>
          <View style={{ width: 40 }} />
        </View>

        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Avatar Section */}
          <View style={styles.avatarContainer}>
            <TouchableOpacity onPress={pickImage} activeOpacity={0.8} style={styles.avatarTouchable}>
              <View style={styles.avatarGlowContainer}>
                <LinearGradient
                  colors={[colors.neon, colors.neonSecondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.avatarGlowBorder}
                >
                  <Image source={{ uri: picture }} style={styles.avatar} />
                </LinearGradient>
              </View>
              <View style={styles.editBadge}>
                <Ionicons name="camera" size={16} color="#ffffff" />
              </View>
            </TouchableOpacity>
            <Text style={styles.avatarHint}>{t('profile.editPhoto')}</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formCard}>
            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('profile.editName')}</Text>
              <View
                style={[
                  styles.textInputWrapper,
                  isFocusedName && styles.textInputWrapperFocused,
                ]}
              >
                <Ionicons name="person-outline" size={20} color={isFocusedName ? colors.neon : colors.textSubtle} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={name}
                  onChangeText={setName}
                  onFocus={() => setIsFocusedName(true)}
                  onBlur={() => setIsFocusedName(false)}
                  placeholder={t('profile.placeholderName')}
                  placeholderTextColor={colors.textSubtle}
                />
              </View>
            </View>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>{t('profile.editEmail')}</Text>
              <View
                style={[
                  styles.textInputWrapper,
                  isFocusedEmail && styles.textInputWrapperFocused,
                ]}
              >
                <Ionicons name="mail-outline" size={20} color={isFocusedEmail ? colors.neon : colors.textSubtle} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setIsFocusedEmail(true)}
                  onBlur={() => setIsFocusedEmail(false)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder={t('profile.placeholderEmail')}
                  placeholderTextColor={colors.textSubtle}
                />
              </View>
            </View>
          </View>

          {/* Save Button */}
          <Animated.View style={{ transform: [{ scale: saveScale }] }}>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
              <LinearGradient
                colors={[colors.neon, colors.neonSecondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.saveBtnGradient}
              >
                <Text style={styles.saveBtnText}>{t('profile.save')}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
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
      marginBottom: 30,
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
    avatarContainer: {
      alignItems: 'center',
      marginBottom: 30,
    },
    avatarTouchable: {
      position: 'relative',
    },
    avatarGlowContainer: {
      shadowColor: colors.neon,
      shadowOpacity: 0.6,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 4 },
      elevation: 10,
    },
    avatarGlowBorder: {
      width: 126,
      height: 126,
      borderRadius: 63,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 3,
    },
    avatar: {
      width: 120,
      height: 120,
      borderRadius: 60,
      borderWidth: 3,
      borderColor: colors.bg,
    },
    editBadge: {
      position: 'absolute',
      bottom: 4,
      right: 4,
      backgroundColor: colors.neonSecondary,
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.bg,
      shadowColor: colors.neonSecondary,
      shadowOpacity: 0.8,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
      elevation: 5,
    },
    avatarHint: {
      marginTop: 12,
      fontSize: 14,
      fontWeight: '700',
      color: colors.neon,
      letterSpacing: 0.5,
    },
    formCard: {
      backgroundColor: colors.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      padding: 24,
      marginBottom: 30,
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      color: colors.textMuted,
      fontSize: 14,
      fontWeight: '800',
      marginBottom: 8,
      letterSpacing: 0.5,
    },
    textInputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      paddingHorizontal: 14,
      height: 52,
    },
    textInputWrapperFocused: {
      borderColor: colors.neon,
      shadowColor: colors.neon,
      shadowOpacity: 0.3,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 0 },
      elevation: 2,
      backgroundColor: isDark ? 'rgba(0, 229, 255, 0.03)' : 'rgba(2, 132, 199, 0.03)',
    },
    inputIcon: {
      marginRight: 10,
    },
    textInput: {
      flex: 1,
      color: colors.text,
      fontSize: 16,
      fontWeight: '600',
    },
    saveBtn: {
      borderRadius: 14,
      overflow: 'hidden',
      shadowColor: colors.neon,
      shadowOpacity: 0.5,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 6,
    },
    saveBtnGradient: {
      height: 54,
      justifyContent: 'center',
      alignItems: 'center',
    },
    saveBtnText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
  });
}
