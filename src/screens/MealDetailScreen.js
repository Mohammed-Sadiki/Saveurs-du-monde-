import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  FlatList,
  Platform,
  Share,
  Linking,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as Contacts from 'expo-contacts';
import * as Sharing from 'expo-sharing';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EtatChargement from '../components/EtatChargement';
import EtatErreur from '../components/EtatErreur';
import { obtenirPlatParId, extraireIngredients } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  ajouterFavori,
  favoriExiste,
  supprimerFavori,
} from '../services/favoris';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ajouterIngredients } from '../services/shoppingList';

export default function MealDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { idMeal } = route.params || {};
  const { user } = useAuth();
  const { colors, isDark } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [meal, setMeal] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [favoriId, setFavoriId] = useState(null);
  const [favoriBusy, setFavoriBusy] = useState(false);

  const [contactsOuverts, setContactsOuverts] = useState(false);
  const [contactsListe, setContactsListe] = useState([]);
  const [photoUri, setPhotoUri] = useState(null);

  // Charger la photo de préparation sauvegardée pour ce plat
  useEffect(() => {
    (async () => {
      if (!idMeal) return;
      try {
        const saved = await AsyncStorage.getItem(`@saveurs_photo_${idMeal}`);
        if (saved) setPhotoUri(saved);
        else setPhotoUri(null);
      } catch {
        /* ignore */
      }
    })();
  }, [idMeal]);

  // Sauvegarder la photo localement
  const sauvegarderPhoto = async (uri) => {
    setPhotoUri(uri);
    if (!idMeal) return;
    try {
      if (uri) {
        await AsyncStorage.setItem(`@saveurs_photo_${idMeal}`, uri);
      } else {
        await AsyncStorage.removeItem(`@saveurs_photo_${idMeal}`);
      }
    } catch {
      /* ignore */
    }
  };

  // Masquer le header natif pour dessiner le header flottant personnalisé
  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const charger = useCallback(async () => {
    if (!idMeal) return;
    setChargement(true);
    setErreur(null);
    try {
      const m = await obtenirPlatParId(idMeal);
      setMeal(m);
      try {
        if (user) {
          const fid = await favoriExiste(user.id, idMeal);
          setFavoriId(fid);
        } else {
          setFavoriId(null);
        }
      } catch (favError) {
        console.warn("Erreur lors de la vérification du favori:", favError);
        setFavoriId(null);
      }
    } catch (e) {
      setErreur(e.message ?? String(e));
    } finally {
      setChargement(false);
    }
  }, [idMeal, user]);

  useEffect(() => {
    charger();
  }, [charger]);

  // Générer des badges esthétiques à partir de l'idMeal pour la cohérence visuelle
  const badgesDetails = useMemo(() => {
    if (!meal) return null;
    const idNum = parseInt(meal.idMeal, 10);
    const temps = `${((idNum % 3) * 15 + 20)} min`;
    const portions = `${((idNum % 3) + 2)} pers.`;
    const diff = (idNum % 3) === 0 ? 'Facile' : (idNum % 3) === 1 ? 'Moyen' : 'Difficile';
    return { temps, portions, diff };
  }, [meal]);

  const onFavori = async () => {
    if (!user) {
      Alert.alert(t('detail.favTitle'), t('detail.favNeedLogin'));
      return;
    }
    if (!meal) return;
    setFavoriBusy(true);
    try {
      if (favoriId) {
        await supprimerFavori(favoriId);
        setFavoriId(null);
        Alert.alert(t('detail.favTitle'), t('detail.favRemoved'));
      } else {
        const row = await ajouterFavori(user.id, meal);
        if (row) {
          setFavoriId(row.id);
          if (String(row.id).startsWith('local_')) {
            Alert.alert(t('detail.favTitle'), "Ajouté à vos favoris (Stockage local).");
          } else {
            Alert.alert(t('detail.favTitle'), t('detail.favAdded'));
          }
        } else {
          const fid = await favoriExiste(user.id, meal.idMeal);
          setFavoriId(fid);
          Alert.alert(t('detail.favTitle'), t('detail.favDup'));
        }
      }
    } catch (e) {
      Alert.alert(t('common.error'), e.message ?? String(e));
    } finally {
      setFavoriBusy(false);
    }
  };

  const prendrePhotoEtPartager = async () => {
    let shot;
    try {
      if (Platform.OS === 'web') {
        try {
          shot = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 0.7,
          });
        } catch {
          shot = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            quality: 0.7,
          });
        }
      } else {
        const cam = await ImagePicker.requestCameraPermissionsAsync();
        if (cam.status !== 'granted') {
          Alert.alert(t('detail.camDeniedTitle'), t('detail.camDeniedMsg'));
          return;
        }
        shot = await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          quality: 0.7,
        });
      }
    } catch (err) {
      Alert.alert(t('common.error') || 'Erreur', err.message ?? String(err));
      return;
    }

    if (shot.canceled || !shot.assets?.[0]) return;
    const uri = shot.assets[0].uri;
    await sauvegarderPhoto(uri);

    if (Platform.OS === 'web') {
      try {
        const responseBlob = await fetch(uri);
        const blob = await responseBlob.blob();
        const file = new File([blob], 'mon-plat.jpg', { type: 'image/jpeg' });
        
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: meal?.strMeal || 'Mon plat',
            text: `Regarde ce plat : ${meal?.strMeal || ''} !`,
          });
          return;
        }
      } catch (e) {
        console.log('Web Share non supporté ou annulé:', e);
      }
      
      setContactsListe([
        { id: 'download', name: '⬇️ Enregistrer la photo', type: 'download', subtitle: 'Télécharger le fichier photo' },
        { id: 'email', name: '✉️ Envoyer par Email', type: 'email', subtitle: 'Partager via votre messagerie' },
        { id: 'copy', name: '🔗 Copier le lien de la recette', type: 'copy', subtitle: 'Copier le lien actuel' },
      ]);
      setContactsOuverts(true);
      return;
    }

    const perm = await Contacts.requestPermissionsAsync();
    if (perm.status !== 'granted') {
      Alert.alert(t('detail.contactsDeniedTitle'), t('detail.contactsDeniedMsg'));
      await partagerAvecSysteme(uri, null);
      return;
    }
    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });
    const avecTel = data
      .filter((c) => c.phoneNumbers && c.phoneNumbers.length > 0)
      .slice(0, 28);
    setContactsListe(avecTel);
    setContactsOuverts(true);
  };

  const partagerAvecSysteme = async (uri, contact) => {
    try {
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'image/jpeg',
          dialogTitle: t('detail.shareDialogTitle'),
        });
      } else {
        await Share.share({
          message: contact
            ? `${t('detail.shareMsgTo')} ${contact.name}`
            : t('detail.shareMsg'),
          url: uri,
        });
      }
    } catch (e) {
      if (contact?.phoneNumbers?.[0]?.number) {
        const tel = contact.phoneNumbers[0].number.replace(/\s/g, '');
        const body = encodeURIComponent(t('detail.smsBody'));
        Linking.openURL(`sms:${tel}?body=${body}`);
      } else {
        Alert.alert(t('detail.shareErrTitle'), e.message ?? String(e));
      }
    }
  };

  const envoyerAuContact = async (contact) => {
    setContactsOuverts(false);
    if (!photoUri) return;
    
    if (Platform.OS === 'web' && contact.type) {
      if (contact.type === 'download') {
        const a = document.createElement('a');
        a.href = photoUri;
        a.download = `${meal?.strMeal?.replace(/\s+/g, '-') || 'plat'}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else if (contact.type === 'email') {
        const subject = encodeURIComponent(`Mon plat : ${meal?.strMeal || ''}`);
        const body = encodeURIComponent(`Regarde la photo de mon plat que j'ai préparé : ${meal?.strMeal || ''}.\n${window.location.href}`);
        Linking.openURL(`mailto:?subject=${subject}&body=${body}`);
      } else if (contact.type === 'copy') {
        try {
          await navigator.clipboard.writeText(window.location.href);
          Alert.alert('Lien copié !', 'Le lien de la recette a été copié.');
        } catch {
          Alert.alert('Erreur', 'Impossible de copier.');
        }
      }
      return;
    }

    await partagerAvecSysteme(photoUri, contact);
  };

  if (chargement) return <EtatChargement />;
  if (erreur || !meal) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        {/* Floating Back Button in case of error */}
        <TouchableOpacity style={[styles.floatingBtn, { top: 50, left: 20 }]} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <EtatErreur
          message={erreur || t('detail.notFound')}
          onReessayer={charger}
        />
      </View>
    );
  }

  const ingredients = extraireIngredients(meal);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentScroll} showsVerticalScrollIndicator={false}>
        
        {/* Hero Image */}
        <View style={styles.heroWrap}>
          <Image source={{ uri: meal.strMealThumb }} style={styles.photo} />
          <LinearGradient
            colors={['rgba(6,7,19,0.5)', 'transparent', 'rgba(6,7,19,0.95)']}
            style={StyleSheet.absoluteFillObject}
          />
        </View>

        {/* Content Body */}
        <View style={styles.body}>
          <Text style={styles.titre}>{meal.strMeal}</Text>
          
          <View style={styles.metaRow}>
            {meal.strArea ? (
              <Text style={styles.pays}>{meal.strArea}</Text>
            ) : null}
            <Text style={styles.ratingText}>⭐ 4.8 (128 avis)</Text>
          </View>

          {/* Badges details */}
          {badgesDetails && (
            <View style={styles.badgesRow}>
              <View style={styles.badgeItem}>
                <Ionicons name="time-outline" size={16} color={colors.neon} />
                <Text style={styles.badgeTxt}>{badgesDetails.temps}</Text>
              </View>
              <View style={styles.badgeItem}>
                <Ionicons name="people-outline" size={16} color={colors.neon} />
                <Text style={styles.badgeTxt}>{badgesDetails.portions}</Text>
              </View>
              <View style={styles.badgeItem}>
                <Ionicons name="flame-outline" size={16} color={colors.neon} />
                <Text style={styles.badgeTxt}>{badgesDetails.diff}</Text>
              </View>
            </View>
          )}

          {/* Ingrédients */}
          <Text style={styles.section}>{t('detail.ingredients')}</Text>
          <View style={styles.ingredientsGroup}>
            {ingredients.map((row, i) => (
              <Text key={i} style={styles.ing}>
                • {row.ingredient}{row.mesure ? ` — ${row.mesure}` : ''}
              </Text>
            ))}
          </View>

          {/* Photo de l'utilisateur (si prise) */}
          {photoUri && (
            <View style={styles.previewContainer}>
              <Text style={styles.section}>Votre réalisation 📸</Text>
              <View style={styles.previewCard}>
                <Image source={{ uri: photoUri }} style={styles.previewImage} />
                <TouchableOpacity
                  style={styles.previewDeleteBtn}
                  onPress={() => sauvegarderPhoto(null)}
                >
                  <Ionicons name="trash-outline" size={18} color="#ff3366" />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Instructions */}
          {meal.strInstructions ? (
            <>
              <Text style={styles.section}>Instructions</Text>
              <Text style={styles.desc}>{meal.strInstructions}</Text>
            </>
          ) : null}
        </View>

      </ScrollView>

      {/* Floating Header */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity style={styles.floatingBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.floatingBtn} onPress={onFavori} disabled={favoriBusy}>
          <Ionicons
            name={favoriId ? "heart" : "heart-outline"}
            size={24}
            color={favoriId ? "#ff3366" : "#ffffff"}
          />
        </TouchableOpacity>
      </View>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        {/* Start Cooking */}
        <TouchableOpacity
          style={styles.btnCook}
          onPress={() => navigation.navigate('CookingMode', { mealName: meal.strMeal, instructions: meal.strInstructions })}
        >
          <LinearGradient
            colors={[colors.neonSecondary, colors.neon]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.btnGrad}
          >
            <Ionicons name="restaurant-outline" size={18} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.btnTxt}>Démarrer la recette</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Add to shopping list */}
        <TouchableOpacity
          style={styles.btnCart}
          onPress={async () => {
            const ingList = extraireIngredients(meal);
            await ajouterIngredients(meal.idMeal, meal.strMeal, ingList);
            Alert.alert('Liste de courses 🛒', `${ingList.length} ingrédient(s) ajouté(s) !`);
          }}
        >
          <Ionicons name="cart-outline" size={20} color={colors.neon} />
        </TouchableOpacity>

        {/* Share */}
        <TouchableOpacity style={styles.btnCart} onPress={prendrePhotoEtPartager}>
          <Ionicons name="share-social-outline" size={20} color={colors.neonSecondary} />
        </TouchableOpacity>
      </View>

      {/* Modal Contacts */}
      <Modal visible={contactsOuverts} animationType="slide" transparent>
        <View style={styles.modalFond}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitre}>{t('detail.chooseContact')}</Text>
            <FlatList
              data={contactsListe}
              keyExtractor={(c, index) => c.id || `c-${index}`}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.contactLigne}
                  onPress={() => envoyerAuContact(item)}
                >
                  <Text style={styles.contactNom}>{item.name}</Text>
                  {item.phoneNumbers && item.phoneNumbers[0] ? (
                    <Text style={styles.contactTel}>
                      {item.phoneNumbers[0].number}
                    </Text>
                  ) : item.subtitle ? (
                    <Text style={styles.contactTel}>
                      {item.subtitle}
                    </Text>
                  ) : null}
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.modalFermer}
              onPress={() => {
                setContactsOuverts(false);
                setPhotoUri(null);
              }}
            >
              <Text style={styles.modalFermerTxt}>{t('detail.cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    contentScroll: {
      paddingBottom: 110,
    },
    heroWrap: {
      width: '100%',
      height: 320,
      position: 'relative',
    },
    photo: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    floatingHeader: {
      position: 'absolute',
      top: 50,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      zIndex: 10,
    },
    floatingBtn: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: 'rgba(6,7,19,0.5)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.15)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    body: {
      paddingHorizontal: 20,
      marginTop: -20,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      backgroundColor: colors.bg,
      paddingTop: 24,
    },
    titre: {
      color: colors.text,
      fontSize: 26,
      fontWeight: '900',
      letterSpacing: 0.3,
    },
    metaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 8,
      marginBottom: 16,
    },
    pays: {
      color: colors.accent,
      fontSize: 16,
      fontWeight: '800',
    },
    ratingText: {
      color: colors.textMuted,
      fontSize: 13,
      fontWeight: '600',
    },
    badgesRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: colors.card,
      borderRadius: 16,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      marginBottom: 20,
    },
    badgeItem: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    badgeTxt: {
      color: colors.text,
      marginLeft: 6,
      fontSize: 13,
      fontWeight: '700',
    },
    section: {
      color: colors.neonSecondary,
      fontSize: 14,
      fontWeight: '800',
      marginTop: 10,
      marginBottom: 12,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
    },
    ingredientsGroup: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      marginBottom: 20,
    },
    ing: {
      color: colors.text,
      fontSize: 14,
      lineHeight: 24,
      fontWeight: '500',
    },
    desc: {
      color: colors.textMuted,
      lineHeight: 22,
      fontSize: 14,
    },
    bottomBar: {
      position: 'absolute',
      bottom: 0, left: 0, right: 0,
      backgroundColor: colors.bg,
      paddingHorizontal: 16,
      paddingTop: 10,
      paddingBottom: 24,
      borderTopWidth: 1,
      borderColor: colors.borderSubtle,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    btnCook: {
      flex: 1,
      borderRadius: 14,
      overflow: 'hidden',
    },
    btnGrad: {
      paddingVertical: 14,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    btnTxt: {
      color: '#ffffff',
      fontWeight: '900',
      fontSize: 14,
    },
    btnCart: {
      width: 48, height: 48,
      borderRadius: 14,
      backgroundColor: colors.card,
      borderWidth: 1, borderColor: colors.borderSubtle,
      justifyContent: 'center', alignItems: 'center',
    },
    modalFond: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.65)',
      justifyContent: 'flex-end',
    },
    modalCard: {
      backgroundColor: colors.cardSolid,
      maxHeight: '70%',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: 20,
      borderTopWidth: 1.5,
      borderColor: colors.borderSubtle,
    },
    modalTitre: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '900',
      paddingHorizontal: 20,
      marginBottom: 10,
    },
    contactLigne: {
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
    },
    contactNom: {
      color: colors.text,
      fontWeight: '700',
      fontSize: 15,
    },
    contactTel: {
      color: colors.textSubtle,
      marginTop: 2,
      fontSize: 13,
    },
    modalFermer: {
      padding: 18,
      alignItems: 'center',
    },
    modalFermerTxt: {
      color: colors.neonSecondary,
      fontWeight: '800',
    },
    previewContainer: {
      marginTop: 15,
      marginBottom: 20,
    },
    previewCard: {
      position: 'relative',
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 1.5,
      borderColor: colors.neon,
      backgroundColor: colors.card,
      height: 220,
      shadowColor: colors.neon,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 5,
    },
    previewImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    previewDeleteBtn: {
      position: 'absolute',
      top: 12,
      right: 12,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: 'rgba(6,7,19,0.75)',
      borderWidth: 1,
      borderColor: 'rgba(255,51,102,0.3)',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
}
