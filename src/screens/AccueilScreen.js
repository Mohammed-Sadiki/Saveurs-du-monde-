import React, { useEffect, useMemo, useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

const FEATURED_REGIONS = [
  { key: 'Japanese',  flag: '🇯🇵', label: 'Japon',    img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=300&q=70' },
  { key: 'Italian',  flag: '🇮🇹', label: 'Italie',   img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=300&q=70' },
  { key: 'Indian',   flag: '🇮🇳', label: 'Inde',     img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=70' },
  { key: 'Mexican',  flag: '🇲🇽', label: 'Mexique',  img: 'https://images.unsplash.com/photo-1518638150341-f706e86654de?w=300&q=70' },
  { key: 'French',   flag: '🇫🇷', label: 'France',   img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&q=70' },
  { key: 'Moroccan', flag: '🇲🇦', label: 'Maroc',    img: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=300&q=70' },
  { key: 'Thai',     flag: '🇹🇭', label: 'Thaïlande',img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=300&q=70' },
];

function getGreeting(userName) {
  const h = new Date().getHours();
  if (h < 12) return { text: `Bon matin${userName ? `, ${userName}` : ''} 🌅`, sub: 'Que cuisinez-vous aujourd\'hui ?' };
  if (h < 14) return { text: `Bon appétit${userName ? `, ${userName}` : ''} 🍽️`, sub: 'L\'heure du déjeuner a sonné !' };
  if (h < 18) return { text: `Bel après-midi${userName ? `, ${userName}` : ''} ☕`, sub: 'Une petite recette à tester ?' };
  return { text: `Bonsoir${userName ? `, ${userName}` : ''} 🌙`, sub: 'Inspirez-vous pour ce soir !' };
}

export default function AccueilScreen() {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const { user } = useAuth();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [suggestion, setSuggestion] = useState(null);
  const [trendingMeals, setTrendingMeals] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [recherche, setRecherche] = useState('');

  // Pulsing ring animation
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const pulse2Anim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulse ring 1
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 1800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1800, useNativeDriver: true }),
      ])
    ).start();
    // Pulse ring 2 (offset)
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse2Anim, { toValue: 1.04, duration: 2200, useNativeDriver: true }),
          Animated.timing(pulse2Anim, { toValue: 1, duration: 2200, useNativeDriver: true }),
        ])
      ).start();
    }, 700);
    // Fade in content
    Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }).start();
  }, []);

  useEffect(() => {
    (async () => {
      setChargement(true);
      try {
        // Load suggestion of the day + 5 trending
        const [r1, ...randoms] = await Promise.all([
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json()),
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json()),
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json()),
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json()),
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json()),
          fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json()),
        ]);
        if (r1.meals?.[0]) {
          const m = r1.meals[0];
          setSuggestion({ idMeal: m.idMeal, strMeal: m.strMeal, strArea: m.strArea || 'Monde', strMealThumb: m.strMealThumb, note: ((parseInt(m.idMeal, 10) % 5) * 0.1 + 4.5).toFixed(1) });
        }
        const trending = randoms
          .filter(r => r.meals?.[0])
          .map(r => r.meals[0])
          .map(m => ({ idMeal: m.idMeal, strMeal: m.strMeal, strArea: m.strArea || 'Monde', strMealThumb: m.strMealThumb, note: ((parseInt(m.idMeal, 10) % 5) * 0.1 + 4.5).toFixed(1) }));
        setTrendingMeals(trending);
      } catch {
        /* silent fallback */
      } finally {
        setChargement(false);
      }
    })();
  }, []);

  const greeting = useMemo(() => getGreeting(user?.name?.split(' ')[0] || null), [user]);

  const surprisePlat = async () => {
    try {
      const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
      const data = await res.json();
      if (data.meals?.[0]) navigation.navigate('Decouverte', { screen: 'MealDetail', params: { idMeal: data.meals[0].idMeal } });
    } catch { Alert.alert('Erreur', 'Impossible de récupérer un plat.'); }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient
        colors={isDark ? ['#020208', '#04041a', '#020208'] : ['#eef2ff', '#dce8ff', '#eef2ff']}
        style={StyleSheet.absoluteFillObject}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <View>
            <Text style={styles.greeting}>{greeting.text}</Text>
            <Text style={styles.greetingSub}>{greeting.sub}</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn} onPress={() => navigation.navigate('ProfilTab')}>
            <View style={styles.notifDot} />
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        </Animated.View>

        {/* ── Brand + Animated Dish ── */}
        <Animated.View style={[styles.heroSection, { opacity: fadeAnim }]}>
          <Text style={styles.brandLine1}>SAVEURS</Text>
          <Text style={styles.brandLine2}>DU MONDE</Text>

          <View style={styles.dishWrapper}>
            {/* Outer glow halo */}
            <Animated.View style={[styles.haloRing, { transform: [{ scale: pulseAnim }] }]} />
            {/* Rotating outer ring */}
            <Animated.View style={[styles.outerRing, { transform: [{ scale: pulse2Anim }] }]}>
              <View style={styles.innerRing}>
                {chargement ? (
                  <View style={styles.dishPlaceholder}>
                    <ActivityIndicator size="large" color={colors.neon} />
                  </View>
                ) : (
                  <Image source={{ uri: suggestion?.strMealThumb }} style={styles.dishImage} />
                )}
              </View>
            </Animated.View>
          </View>

          {/* Stats row */}
          <View style={styles.statsRow}>
            {[['25', 'Pays'], ['300+', 'Recettes'], ['14', 'Catégories']].map(([val, lbl], i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statVal}>{val}</Text>
                <Text style={styles.statLbl}>{lbl}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── Search ── */}
        <Animated.View style={[styles.searchBar, { opacity: fadeAnim }]}>
          <Ionicons name="search-outline" size={18} color={colors.textSubtle} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher une recette, un pays..."
            placeholderTextColor={colors.textSubtle}
            value={recherche}
            onChangeText={setRecherche}
            onSubmitEditing={() => {
              if (recherche.trim()) {
                navigation.navigate('Decouverte', { screen: 'Plats', params: { area: null, category: null } });
                setRecherche('');
              }
            }}
          />
          {recherche.length > 0 && (
            <TouchableOpacity onPress={() => setRecherche('')}>
              <Ionicons name="close-circle" size={18} color={colors.textSubtle} />
            </TouchableOpacity>
          )}
        </Animated.View>

        {/* ── Quick Actions ── */}
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <View style={styles.actionsRow}>
          {[
            { label: 'Cuisines', sub: 'Explorer', icon: 'earth-outline', color: colors.neon, onPress: () => navigation.navigate('Decouverte', { screen: 'CuisinesList' }) },
            { label: 'Surprise', sub: 'Aléatoire', icon: 'shuffle-outline', color: colors.neonSecondary, onPress: surprisePlat },
            { label: 'Favoris', sub: 'Mes plats', icon: 'heart-outline', color: '#ff3366', onPress: () => navigation.navigate('FavorisTab') },
            { label: 'Profil', sub: 'Mon compte', icon: 'person-outline', color: '#a855f7', onPress: () => navigation.navigate('ProfilTab') },
          ].map((act, i) => (
            <TouchableOpacity key={i} style={styles.actionCard} onPress={act.onPress} activeOpacity={0.7}>
              <View style={[styles.actionIconBox, { borderColor: act.color, shadowColor: act.color }]}>
                <Ionicons name={act.icon} size={22} color={act.color} />
              </View>
              <Text style={styles.actionTitle}>{act.label}</Text>
              <Text style={styles.actionSub}>{act.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Régions tendance ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Régions tendance</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Decouverte', { screen: 'CuisinesList' })}>
            <Text style={styles.seeAll}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={FEATURED_REGIONS}
          keyExtractor={(item) => item.key}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.regionsList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.regionCard}
              onPress={() => navigation.navigate('Decouverte', { screen: 'Plats', params: { area: item.key } })}
              activeOpacity={0.8}
            >
              <Image source={{ uri: item.img }} style={styles.regionImg} />
              <LinearGradient
                colors={['transparent', 'rgba(2,2,8,0.85)']}
                style={StyleSheet.absoluteFillObject}
              />
              <View style={styles.regionMeta}>
                <Text style={styles.regionFlag}>{item.flag}</Text>
                <Text style={styles.regionLabel}>{item.label}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* ── Suggestion du jour ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Suggestion du jour</Text>
          <TouchableOpacity onPress={surprisePlat}>
            <View style={styles.refreshBtn}>
              <Ionicons name="refresh-outline" size={16} color={colors.neon} />
            </View>
          </TouchableOpacity>
        </View>

        {chargement ? (
          <View style={styles.loaderBox}><ActivityIndicator color={colors.neon} /></View>
        ) : suggestion ? (
          <TouchableOpacity
            style={styles.suggCard}
            onPress={() => navigation.navigate('Decouverte', { screen: 'MealDetail', params: { idMeal: suggestion.idMeal } })}
            activeOpacity={0.85}
          >
            <Image source={{ uri: suggestion.strMealThumb }} style={styles.suggThumb} />
            <View style={styles.suggBody}>
              <View style={styles.suggTagWrap}>
                <Text style={styles.suggTag}>✨ Du jour</Text>
              </View>
              <Text style={styles.suggName} numberOfLines={2}>{suggestion.strMeal}</Text>
              <Text style={styles.suggArea}>{suggestion.strArea}</Text>
              <Text style={styles.suggStar}>⭐ {suggestion.note}</Text>
            </View>
            <View style={styles.suggArrow}>
              <Ionicons name="arrow-forward" size={18} color={colors.neon} />
            </View>
          </TouchableOpacity>
        ) : null}

        {/* ── À découvrir ── */}
        {trendingMeals.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>À découvrir</Text>
            </View>
            <FlatList
              data={trendingMeals}
              keyExtractor={(item) => item.idMeal}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.trendingList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.trendCard}
                  onPress={() => navigation.navigate('Decouverte', { screen: 'MealDetail', params: { idMeal: item.idMeal } })}
                  activeOpacity={0.8}
                >
                  <Image source={{ uri: item.strMealThumb }} style={styles.trendImg} />
                  <LinearGradient
                    colors={['transparent', 'rgba(2,2,8,0.9)']}
                    style={[StyleSheet.absoluteFillObject, { borderRadius: 16 }]}
                  />
                  <View style={styles.trendMeta}>
                    <Text style={styles.trendName} numberOfLines={2}>{item.strMeal}</Text>
                    <Text style={styles.trendStar}>⭐ {item.note}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </>
        )}

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    container: { flex: 1 },
    content: { paddingBottom: 24 },

    /* Header */
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 22,
      paddingTop: 12,
      paddingBottom: 4,
    },
    greeting: {
      fontSize: 18,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.2,
    },
    greetingSub: {
      fontSize: 12,
      color: colors.textMuted,
      marginTop: 3,
      fontWeight: '500',
    },
    notifBtn: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    notifDot: {
      position: 'absolute',
      top: 9,
      right: 9,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#ff3366',
      borderWidth: 1.5,
      borderColor: colors.bg,
      zIndex: 1,
    },

    /* Hero */
    heroSection: {
      alignItems: 'center',
      paddingTop: 10,
      paddingBottom: 6,
    },
    brandLine1: {
      fontSize: 34,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 3,
    },
    brandLine2: {
      fontSize: 34,
      fontWeight: '900',
      color: colors.neon,
      letterSpacing: 3,
      textShadowColor: colors.neon,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 14,
      marginBottom: 18,
    },
    dishWrapper: {
      width: 230,
      height: 230,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 18,
    },
    haloRing: {
      position: 'absolute',
      width: 230,
      height: 230,
      borderRadius: 115,
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.neon,
      opacity: 0.25,
      shadowColor: colors.neon,
      shadowOpacity: 1,
      shadowRadius: 30,
      shadowOffset: { width: 0, height: 0 },
    },
    outerRing: {
      width: 216,
      height: 216,
      borderRadius: 108,
      borderWidth: 2.5,
      borderColor: colors.neon,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.neon,
      shadowOpacity: 0.9,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 0 },
      elevation: 12,
    },
    innerRing: {
      width: 200,
      height: 200,
      borderRadius: 100,
      borderWidth: 2,
      borderColor: colors.neonSecondary,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.neonSecondary,
      shadowOpacity: 0.6,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 0 },
      overflow: 'hidden',
    },
    dishImage: {
      width: 196,
      height: 196,
      borderRadius: 98,
    },
    dishPlaceholder: {
      width: 196,
      height: 196,
      borderRadius: 98,
      backgroundColor: colors.card,
      justifyContent: 'center',
      alignItems: 'center',
    },

    /* Stats */
    statsRow: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      paddingVertical: 14,
      paddingHorizontal: 10,
      marginHorizontal: 22,
      width: '88%',
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statVal: {
      fontSize: 20,
      fontWeight: '900',
      color: colors.neon,
      textShadowColor: colors.neon,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 8,
    },
    statLbl: {
      fontSize: 11,
      color: colors.textMuted,
      fontWeight: '600',
      marginTop: 3,
    },

    /* Search */
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      paddingHorizontal: 14,
      paddingVertical: 13,
      marginHorizontal: 22,
      marginTop: 20,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    searchIcon: { marginRight: 10 },
    searchInput: {
      flex: 1,
      color: colors.text,
      fontSize: 14,
      fontWeight: '500',
    },

    /* Sections */
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 22,
      marginBottom: 14,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '900',
      color: colors.text,
      letterSpacing: 0.3,
      paddingHorizontal: 22,
      marginBottom: 14,
    },
    seeAll: {
      color: colors.neon,
      fontSize: 13,
      fontWeight: '700',
    },

    /* Quick Actions */
    actionsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 22,
      marginBottom: 28,
    },
    actionCard: { width: '23%', alignItems: 'center' },
    actionIconBox: {
      width: 54,
      height: 54,
      borderRadius: 16,
      backgroundColor: colors.card,
      borderWidth: 1.5,
      justifyContent: 'center',
      alignItems: 'center',
      shadowOpacity: 0.4,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 4,
    },
    actionTitle: {
      fontSize: 11,
      fontWeight: '800',
      color: colors.text,
      marginTop: 8,
      textAlign: 'center',
    },
    actionSub: {
      fontSize: 10,
      color: colors.textSubtle,
      marginTop: 2,
      textAlign: 'center',
    },

    /* Regions */
    regionsList: {
      paddingLeft: 22,
      paddingRight: 10,
      marginBottom: 28,
    },
    regionCard: {
      width: 110,
      height: 140,
      borderRadius: 18,
      marginRight: 12,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    regionImg: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    regionMeta: {
      position: 'absolute',
      bottom: 10,
      left: 10,
    },
    regionFlag: { fontSize: 22, marginBottom: 2 },
    regionLabel: {
      color: '#ffffff',
      fontSize: 12,
      fontWeight: '800',
      letterSpacing: 0.3,
    },

    /* Suggestion */
    suggCard: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: 20,
      marginHorizontal: 22,
      marginBottom: 28,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      overflow: 'hidden',
      alignItems: 'center',
      shadowColor: colors.neon,
      shadowOpacity: 0.1,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 3 },
      elevation: 4,
    },
    suggThumb: {
      width: 90,
      height: 90,
    },
    suggBody: {
      flex: 1,
      paddingLeft: 14,
      paddingVertical: 12,
    },
    suggTagWrap: { marginBottom: 5 },
    suggTag: {
      color: colors.neon,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.5,
    },
    suggName: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '800',
      lineHeight: 20,
    },
    suggArea: {
      color: colors.textMuted,
      fontSize: 12,
      marginTop: 3,
    },
    suggStar: {
      color: '#f5a623',
      fontSize: 12,
      fontWeight: '700',
      marginTop: 3,
    },
    suggArrow: {
      paddingRight: 16,
    },
    refreshBtn: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      justifyContent: 'center',
      alignItems: 'center',
    },

    /* Trending */
    trendingList: {
      paddingLeft: 22,
      paddingRight: 10,
      marginBottom: 8,
    },
    trendCard: {
      width: 150,
      height: 200,
      borderRadius: 16,
      marginRight: 14,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      justifyContent: 'flex-end',
    },
    trendImg: {
      ...StyleSheet.absoluteFillObject,
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    trendMeta: {
      padding: 12,
    },
    trendName: {
      color: '#ffffff',
      fontSize: 13,
      fontWeight: '800',
      lineHeight: 18,
    },
    trendStar: {
      color: '#f5a623',
      fontSize: 11,
      fontWeight: '700',
      marginTop: 4,
    },

    loaderBox: {
      height: 90,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 22,
      marginBottom: 28,
    },
  });
}
