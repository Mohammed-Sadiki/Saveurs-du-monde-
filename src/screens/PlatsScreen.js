import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import EtatChargement from '../components/EtatChargement';
import EtatErreur from '../components/EtatErreur';
import {
  listerPlatsParZone,
  listerPlatsParCategorie,
  rechercherPlats,
} from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { ajouterFavori, supprimerFavoriParPlat, favoriExiste, listerFavoris } from '../services/favoris';

const AREA_BANNERS = {
  American: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80",
  British: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
  Canadian: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=80",
  Chinese: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80",
  French: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  Greek: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
  Indian: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
  Italian: "https://images.unsplash.com/photo-1595624871930-6e8537998592?w=600&q=80",
  Japanese: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=80",
  Mexican: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80",
  Moroccan: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&q=80",
  Spanish: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=600&q=80",
  Thai: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80",
  Turkish: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80",
  Vietnamese: "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?w=600&q=80",
  Unknown: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
};

export default function PlatsScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { area, category } = route.params || {};
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const { user } = useAuth();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [plats, setPlats] = useState([]);
  const [userFavIds, setUserFavIds] = useState(new Set());
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [recherche, setRecherche] = useState('');

  const labelBandeau = useMemo(() => area || category || 'Plats', [area, category]);
  const imgBandeau = useMemo(() => {
    if (area && AREA_BANNERS[area]) return AREA_BANNERS[area];
    return AREA_BANNERS.Unknown;
  }, [area]);

  // Charger les favoris de l'utilisateur pour surligner les cœurs
  const chargerFavorisIds = useCallback(async () => {
    if (!user) return;
    try {
      const list = await listerFavoris(user.id);
      const ids = new Set(list.map(f => f.plat_id));
      setUserFavIds(ids);
    } catch {
      // ignore silently
    }
  }, [user]);

  const chargerBase = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      let data = [];
      if (area) data = await listerPlatsParZone(area);
      else if (category) data = await listerPlatsParCategorie(category);
      else data = await listerPlatsParZone('French'); // fallback

      // Ajouter une note mockée consistante pour chaque plat
      const platsAvecNote = data.map((meal) => ({
        ...meal,
        note: ((parseInt(meal.idMeal, 10) % 5) * 0.1 + 4.5).toFixed(1),
      }));

      setPlats(platsAvecNote);
      await chargerFavorisIds();
    } catch (e) {
      setErreur(e.message ?? String(e));
    } finally {
      setChargement(false);
    }
  }, [area, category, chargerFavorisIds]);

  useEffect(() => {
    navigation.setOptions({ title: labelBandeau });
  }, [navigation, labelBandeau]);

  useEffect(() => {
    chargerBase();
  }, [chargerBase]);

  // Recherche : filtre local d'abord, API en fallback
  useEffect(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return undefined;

    // 1. Instant local filter on already-loaded list
    const localRef = plats; // closure capture
    const localFiltered = localRef.filter(
      (m) =>
        (m.strMeal || '').toLowerCase().includes(q) ||
        (m.strArea || '').toLowerCase().includes(q) ||
        (m.strCategory || '').toLowerCase().includes(q)
    );
    if (localFiltered.length > 0) {
      setPlats(localFiltered);
      return undefined;
    }

    // 2. Fallback: API search (only when local yields nothing)
    const timer = setTimeout(async () => {
      setChargement(true);
      setErreur(null);
      try {
        const data = await rechercherPlats(q);
        const filtre = (m) => {
          if (area) return (m.strArea || '') === area;
          if (category) return (m.strCategory || '') === category;
          return true;
        };
        const filtered = area || category ? data.filter(filtre) : data;
        const platsAvecNote = (filtered.length > 0 ? filtered : data).map((meal) => ({
          ...meal,
          note: ((parseInt(meal.idMeal, 10) % 5) * 0.1 + 4.5).toFixed(1),
        }));
        setPlats(platsAvecNote);
      } catch (e) {
        setErreur(e.message ?? String(e));
      } finally {
        setChargement(false);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [recherche, area, category]);

  const onChangeRecherche = (text) => {
    setRecherche(text);
    if (text.trim() === '') {
      chargerBase();
    }
  };

  const toggleFavori = async (item) => {
    if (!user) {
      Alert.alert(t('detail.favTitle'), t('detail.favNeedLogin'));
      return;
    }
    try {
      const idMealStr = String(item.idMeal);
      if (userFavIds.has(idMealStr)) {
        await supprimerFavoriParPlat(user.id, idMealStr);
        setUserFavIds(prev => {
          const next = new Set(prev);
          next.delete(idMealStr);
          return next;
        });
        Alert.alert(t('detail.favTitle'), t('detail.favRemoved'));
      } else {
        const row = await ajouterFavori(user.id, item);
        setUserFavIds(prev => {
          const next = new Set(prev);
          if (row) {
            next.add(idMealStr);
            if (String(row.id).startsWith('local_')) {
              Alert.alert(t('detail.favTitle'), "Ajouté à vos favoris (Stockage local).");
            } else {
              Alert.alert(t('detail.favTitle'), t('detail.favAdded'));
            }
          } else {
            Alert.alert(t('detail.favTitle'), t('detail.favDup'));
          }
          return next;
        });
      }
    } catch (e) {
      Alert.alert(t('common.error'), e.message ?? String(e));
    }
  };

  const renderItem = ({ item }) => {
    const isFav = userFavIds.has(String(item.idMeal));
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('MealDetail', { idMeal: item.idMeal })}
      >
        <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
        <View style={styles.cardBody}>
          <Text style={styles.nom} numberOfLines={2}>
            {item.strMeal}
          </Text>
          <View style={styles.metaWrap}>
            <Text style={styles.star}>⭐ {item.note}</Text>
          </View>
        </View>
        
        {/* Heart button */}
        <TouchableOpacity style={styles.heartBtn} onPress={() => toggleFavori(item)}>
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={22}
            color={isFav ? "#ff3366" : colors.textSubtle}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  if (chargement && plats.length === 0) return <EtatChargement />;
  if (erreur && plats.length === 0) {
    return <EtatErreur message={erreur} onReessayer={chargerBase} />;
  }

  return (
    <View style={styles.container}>
      {/* Bandeau supérieur décoratif */}
      <ImageBackground source={{ uri: imgBandeau }} style={styles.bandeau}>
        <View style={styles.bandeauOverlay} />
        <View style={styles.bandeauContent}>
          <Text style={styles.bandeauTitle}>{labelBandeau}</Text>
          <Text style={styles.bandeauSub}>{plats.length} recettes trouvées</Text>
        </View>
      </ImageBackground>

      {/* Barre de Recherche */}
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={18} color={colors.textSubtle} style={styles.searchIcon} />
        <TextInput
          style={styles.search}
          placeholder={t('plats.searchPh')}
          placeholderTextColor={colors.textSubtle}
          value={recherche}
          onChangeText={onChangeRecherche}
        />
      </View>

      <FlatList
        data={plats}
        keyExtractor={(it) => it.idMeal}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.vide}>{t('plats.empty')}</Text>
        }
      />
    </View>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    bandeau: {
      height: 140,
      justifyContent: 'flex-end',
    },
    bandeauOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(5, 5, 15, 0.55)',
    },
    bandeauContent: {
      padding: 16,
    },
    bandeauTitle: {
      fontSize: 24,
      fontWeight: '900',
      color: '#ffffff',
      letterSpacing: 0.5,
    },
    bandeauSub: {
      fontSize: 12,
      color: 'rgba(255, 255, 255, 0.75)',
      marginTop: 4,
      fontWeight: '600',
    },
    searchWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      marginHorizontal: 16,
      marginVertical: 12,
      borderRadius: 14,
      paddingHorizontal: 12,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    searchIcon: {
      marginRight: 8,
    },
    search: {
      flex: 1,
      color: colors.text,
      paddingVertical: 10,
      fontSize: 14,
    },
    list: {
      paddingHorizontal: 16,
      paddingBottom: 24,
    },
    card: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: 16,
      marginBottom: 10,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      alignItems: 'center',
      paddingRight: 10,
    },
    thumb: {
      width: 78,
      height: 78,
      borderRadius: 12,
      margin: 8,
    },
    cardBody: {
      flex: 1,
      paddingLeft: 4,
      justifyContent: 'center',
    },
    nom: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '800',
    },
    metaWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    star: {
      color: '#f5a623',
      fontSize: 12,
      fontWeight: '600',
    },
    heartBtn: {
      padding: 8,
    },
    vide: {
      color: colors.textSubtle,
      textAlign: 'center',
      marginTop: 32,
    },
  });
}
