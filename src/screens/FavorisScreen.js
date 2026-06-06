import React, { useCallback, useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { listerFavoris, supprimerFavori } from '../services/favoris';
import { obtenirPlatParId } from '../services/api';
import { Ionicons } from '@expo/vector-icons';
import { supabasePret } from '../services/supabase';

export default function FavorisScreen() {
  const navigation = useNavigation();
  const { user, ready, googleRequestReady, promptGoogleSignIn } = useAuth();
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [favoris, setFavoris] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState(null);

  const chargerFavoris = useCallback(async () => {
    if (!user) return;
    setChargement(true);
    setErreur(null);
    try {
      const list = await listerFavoris(user.id);
      const details = await Promise.all(
        list.map(async (fav) => {
          try {
            const data = await obtenirPlatParId(fav.plat_id);
            if (data) {
              return {
                idFavori: fav.id,
                idMeal: fav.plat_id,
                strMeal: data.strMeal,
                strMealThumb: data.strMealThumb,
                strArea: data.strArea,
                note: ((parseInt(fav.plat_id, 10) % 5) * 0.1 + 4.5).toFixed(1),
              };
            }
            return null;
          } catch { return null; }
        })
      );
      setFavoris(details.filter(Boolean));
    } catch (e) {
      setErreur(e.message ?? String(e));
    } finally {
      setChargement(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      if (user) chargerFavoris();
      else setFavoris([]);
    }, [user, chargerFavoris])
  );

  const onSupprimer = async (idFavori) => {
    try {
      await supprimerFavori(idFavori);
      setFavoris((prev) => prev.filter((item) => item.idFavori !== idFavori));
    } catch (e) {
      Alert.alert(t('common.error'), e.message ?? String(e));
    }
  };

  const onGoogle = async () => {
    try { await promptGoogleSignIn(); }
    catch (e) { Alert.alert(t('home.loginTitle'), e.message ?? String(e)); }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Decouverte', { screen: 'MealDetail', params: { idMeal: item.idMeal } })}
      activeOpacity={0.75}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
      <View style={styles.cardBody}>
        <Text style={styles.nom} numberOfLines={1}>{item.strMeal}</Text>
        <Text style={styles.pays}>{item.strArea || 'Monde'}</Text>
        <View style={styles.ratingWrap}>
          <Text style={styles.star}>⭐ {item.note}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.heartBtn} onPress={() => onSupprimer(item.idFavori)}>
        <Ionicons name="heart" size={24} color="#ff3366" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (!ready || (chargement && favoris.length === 0)) {
    return (
      <SafeAreaView style={styles.center} edges={['top']}>
        <ActivityIndicator size="large" color={colors.neon} />
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>Mes Favoris</Text>
          <Text style={styles.subtitle}>Retrouvez ici tous vos plats préférés.</Text>
        </View>
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconWrap}>
            <Ionicons name="heart-outline" size={52} color={colors.neonSecondary} />
          </View>
          <Text style={styles.emptyText}>{t('detail.favNeedLogin')}</Text>
          <TouchableOpacity
            style={[styles.googleBtn, !googleRequestReady && styles.disabled]}
            onPress={onGoogle}
            disabled={!googleRequestReady}
          >
            <Text style={styles.googleTxt}>{t('home.google')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes Favoris</Text>
        <Text style={styles.subtitle}>Retrouvez ici tous vos plats préférés.</Text>
      </View>

      {favoris.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconWrap}>
            <Ionicons name="heart-dislike-outline" size={52} color={colors.textSubtle} />
          </View>
          <Text style={styles.emptyText}>Aucun favori pour le moment.</Text>
        </View>
      ) : (
        <FlatList
          data={favoris}
          keyExtractor={(item) => item.idFavori}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    center: {
      flex: 1,
      backgroundColor: colors.bg,
      justifyContent: 'center',
      alignItems: 'center',
    },
    header: {
      paddingHorizontal: 22,
      paddingTop: 16,
      paddingBottom: 18,
    },
    title: {
      fontSize: 30,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.4,
    },
    subtitle: {
      fontSize: 13,
      color: colors.textMuted,
      marginTop: 5,
      fontWeight: '500',
    },
    list: {
      paddingHorizontal: 20,
      paddingBottom: 40,
    },
    card: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: 18,
      marginBottom: 12,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      alignItems: 'center',
      paddingRight: 12,
    },
    thumb: {
      width: 84,
      height: 84,
      borderRadius: 14,
      margin: 8,
    },
    cardBody: {
      flex: 1,
      justifyContent: 'center',
      paddingLeft: 4,
    },
    nom: {
      color: colors.text,
      fontSize: 16,
      fontWeight: '800',
    },
    pays: {
      color: colors.textMuted,
      fontSize: 13,
      marginTop: 3,
      fontWeight: '500',
    },
    ratingWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 5,
    },
    star: {
      color: '#f5a623',
      fontSize: 12,
      fontWeight: '700',
    },
    heartBtn: { padding: 10 },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 40,
    },
    emptyIconWrap: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderColor: colors.borderSubtle,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
    },
    emptyText: {
      color: colors.textMuted,
      fontSize: 15,
      textAlign: 'center',
      lineHeight: 22,
      marginBottom: 28,
    },
    googleBtn: {
      backgroundColor: colors.googleBtnBg,
      paddingVertical: 14,
      paddingHorizontal: 24,
      borderRadius: 14,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.borderStrong,
      width: '100%',
    },
    googleTxt: {
      color: colors.googleBtnText,
      fontWeight: '800',
      fontSize: 15,
    },
    disabled: { opacity: 0.45 },
  });
}
