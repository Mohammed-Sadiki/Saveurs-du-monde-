import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  ImageBackground,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EtatChargement from '../components/EtatChargement';
import EtatErreur from '../components/EtatErreur';
import { listerZones, listerCategories, listerPlatsParZone, listerPlatsParCategorie } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { Ionicons } from '@expo/vector-icons';

const DRAPEAUX = {
  American: "🇺🇸", British: "🇬🇧", Canadian: "🇨🇦", Chinese: "🇨🇳",
  Croatian: "🇭🇷", Dutch: "🇳🇱", Egyptian: "🇪🇬", Filipino: "🇵🇭",
  French: "🇫🇷", Greek: "🇬🇷", Indian: "🇮🇳", Irish: "🇮🇪",
  Italian: "🇮🇹", Jamaican: "🇯🇲", Japanese: "🇯🇵", Kenyan: "🇰🇪",
  Malaysian: "🇲🇾", Mexican: "🇲🇽", Moroccan: "🇲🇦", Norwegian: "🇳🇴",
  Polish: "🇵🇱", Portuguese: "🇵🇹", Russian: "🇷🇺", Spanish: "🇪🇸",
  Thai: "🇹🇭", Tunisian: "🇹🇳", Turkish: "🇹🇷", Unknown: "🌍",
  Vietnamese: "🇻🇳"
};

const VALID_AREAS = new Set([
  "American", "British", "Canadian", "Chinese", "Croatian", "Egyptian", "Filipino",
  "French", "Greek", "Irish", "Italian", "Jamaican", "Japanese", "Kenyan",
  "Malaysian", "Mexican", "Moroccan", "Polish", "Portuguese", "Russian",
  "Spanish", "Thai", "Tunisian", "Turkish", "Vietnamese"
]);

const AREA_IMAGES = {
  American: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=400&q=70",
  British: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?w=400&q=70",
  Canadian: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=400&q=70",
  Chinese: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&q=70",
  Croatian: "https://images.unsplash.com/photo-1555992336-03a23c7b20eb?w=400&q=70",
  Dutch: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=70",
  Egyptian: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=400&q=70",
  Filipino: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400&q=70",
  French: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=70",
  Greek: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&q=70",
  Indian: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=70",
  Irish: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=70",
  Italian: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=70",
  Jamaican: "https://images.unsplash.com/photo-1532884961531-e71f8792a4f6?w=400&q=70",
  Japanese: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=70",
  Kenyan: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&q=70",
  Malaysian: "https://images.unsplash.com/photo-1596422846543-75c6fc18a51b?w=400&q=70",
  Mexican: "https://images.unsplash.com/photo-1518638150341-f706e86654de?w=400&q=70",
  Moroccan: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=400&q=70",
  Norwegian: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&q=70",
  Polish: "https://images.unsplash.com/photo-1519155900282-7fcc04a43a85?w=400&q=70",
  Portuguese: "https://images.unsplash.com/photo-1509840144299-db975b20a6bb?w=400&q=70",
  Russian: "https://images.unsplash.com/photo-1513326796272-4ab1a5905271?w=400&q=70",
  Spanish: "https://images.unsplash.com/photo-1583779457094-0e34a7082500?w=400&q=70",
  Thai: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&q=70",
  Tunisian: "https://images.unsplash.com/photo-1534008757030-27299c4371b6?w=400&q=70",
  Turkish: "https://images.unsplash.com/photo-1527838832700-50592524df7e?w=400&q=70",
  Vietnamese: "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=70",
  Unknown: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=70"
};

const CATEGORY_IMAGES = {
  Beef: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=70",
  Chicken: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=70",
  Dessert: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=70",
  Lamb: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&q=70",
  Miscellaneous: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=70",
  Pasta: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=70",
  Pork: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=70",
  Seafood: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&q=70",
  Side: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=70",
  Starter: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=400&q=70",
  Vegan: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=70",
  Vegetarian: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=70",
  Breakfast: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&q=70",
  Goat: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&q=70",
};

export default function CuisinesScreen() {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [mode, setMode] = useState('pays');
  const [items, setItems] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [counts, setCounts] = useState({});

  const chargerCounts = async (itemsList, currentMode) => {
    // background load counts
    const tempCounts = { ...counts };
    try {
      await Promise.all(
        itemsList.map(async (item) => {
          const key = currentMode === 'pays' ? item.strArea : item.strCategory;
          const cacheKey = `${currentMode}:${key}`;
          if (tempCounts[cacheKey] !== undefined) return;

          try {
            const list = currentMode === 'pays'
              ? await listerPlatsParZone(item.strArea)
              : await listerPlatsParCategorie(item.strCategory);
            tempCounts[cacheKey] = list.length;
          } catch {
            tempCounts[cacheKey] = 0;
          }
        })
      );
      setCounts(tempCounts);
    } catch (e) {
      console.warn('[CuisinesScreen] Erreur de chargement des compteurs :', e);
    }
  };

  const charger = async () => {
    setChargement(true);
    setErreur(null);
    try {
      const data = mode === 'pays' ? await listerZones() : await listerCategories();
      const zonesValides = mode === 'pays'
        ? data.filter(item => VALID_AREAS.has(item.strArea))
        : data;
      setItems(zonesValides);
      chargerCounts(zonesValides, mode);
    } catch (e) {
      setErreur(e.message ?? String(e));
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    charger();
  }, [mode]);

  const itemsFiltrés = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return items;
    return items.filter(item => {
      const label = mode === 'pays' ? item.strArea : item.strCategory;
      return label.toLowerCase().includes(q);
    });
  }, [items, recherche, mode]);

  if (chargement) return <EtatChargement />;
  if (erreur) return <EtatErreur message={erreur} onReessayer={charger} />;

  const onItem = (item) => {
    if (mode === 'pays') {
      navigation.navigate('Plats', { area: item.strArea });
    } else {
      navigation.navigate('Plats', { category: item.strCategory });
    }
  };

  const renderItem = ({ item }) => {
    const isPays = mode === 'pays';
    const label = isPays ? item.strArea : item.strCategory;
    const flag = isPays ? (DRAPEAUX[label] || "🌍") : "🍽️";
    const imgUrl = isPays ? (AREA_IMAGES[label] || AREA_IMAGES.Unknown) : (CATEGORY_IMAGES[label] || CATEGORY_IMAGES.Miscellaneous);
    
    const key = isPays ? item.strArea : item.strCategory;
    const cacheKey = `${mode}:${key}`;
    const recCount = counts[cacheKey] !== undefined ? counts[cacheKey] : '...';

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => onItem(item)}
        activeOpacity={0.9}
      >
        <ImageBackground
          source={{ uri: imgUrl }}
          style={styles.cardBg}
          imageStyle={{ borderRadius: 16 }}
        >
          <View style={styles.cardOverlay} />
          
          <View style={styles.cardContent}>
            <View style={styles.cardTextWrap}>
              <Text style={styles.cardTitle}>{flag} {label}</Text>
              <Text style={styles.cardSub}>
                {recCount === '...' ? 'Chargement…' : `${recCount} recette${recCount > 1 ? 's' : ''}`}
              </Text>
            </View>
            <View style={styles.arrowCircle}>
              <Ionicons name="arrow-forward" size={14} color="#00e5ff" />
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Barre de Recherche */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={colors.textSubtle} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un pays ou une catégorie..."
          placeholderTextColor={colors.textSubtle}
          value={recherche}
          onChangeText={setRecherche}
        />
      </View>

      {/* Segmented Control */}
      <View style={styles.toggle}>
        <Pressable
          style={[styles.seg, mode === 'pays' && styles.segActive]}
          onPress={() => { setMode('pays'); setRecherche(''); }}
        >
          <Text style={[styles.segTxt, mode === 'pays' && styles.segTxtActive]}>
            {t('cuisines.byCountry')}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.seg, mode === 'categorie' && styles.segActive]}
          onPress={() => { setMode('categorie'); setRecherche(''); }}
        >
          <Text style={[styles.segTxt, mode === 'categorie' && styles.segTxtActive]}>
            {t('cuisines.byCategory')}
          </Text>
        </Pressable>
      </View>

      {/* FlatList */}
      <FlatList
        data={itemsFiltrés}
        keyExtractor={(it, i) => `${mode}-${it.strArea || it.strCategory || i}`}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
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
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginHorizontal: 16,
      marginTop: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    searchIcon: {
      marginRight: 10,
    },
    searchInput: {
      flex: 1,
      color: colors.text,
      fontSize: 14,
    },
    toggle: {
      flexDirection: 'row',
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.card,
      borderRadius: 14,
      padding: 4,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    seg: {
      flex: 1,
      paddingVertical: 10,
      alignItems: 'center',
      borderRadius: 10,
    },
    segActive: {
      backgroundColor: colors.cardSolid,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      shadowColor: colors.neon,
      shadowOpacity: 0.15,
      shadowRadius: 6,
    },
    segTxt: {
      color: colors.textMuted,
      fontWeight: '600',
      fontSize: 14,
    },
    segTxtActive: {
      color: colors.neon,
      fontWeight: '800',
    },
    list: {
      paddingHorizontal: 16,
      paddingBottom: 24,
    },
    card: {
      height: 104,
      borderRadius: 18,
      marginBottom: 12,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      shadowColor: '#000',
      shadowOpacity: 0.3,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 5 },
      elevation: 5,
    },
    cardBg: {
      flex: 1,
      justifyContent: 'center',
    },
    cardOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(5, 5, 15, 0.55)', // overlay foncé pour lisibilité du texte blanc
    },
    cardContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    cardTextWrap: {
      justifyContent: 'center',
    },
    cardTitle: {
      color: '#ffffff',
      fontSize: 18,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    cardSub: {
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: 12,
      fontWeight: '600',
      marginTop: 4,
    },
    arrowCircle: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: 'rgba(0,229,255,0.15)',
      borderWidth: 1.5,
      borderColor: 'rgba(0,229,255,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
}
