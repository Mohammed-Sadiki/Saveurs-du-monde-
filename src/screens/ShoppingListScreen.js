import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  SectionList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import {
  listerCourses,
  toggleCourseItem,
  supprimerCourseItem,
  viderChecked,
  viderTout,
} from '../services/shoppingList';

export default function ShoppingListScreen() {
  const navigation = useNavigation();
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

  const [items, setItems] = useState([]);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const list = await listerCourses();
        setItems(list);
      })();
    }, [])
  );

  const sections = useMemo(() => {
    const unchecked = items.filter((i) => !i.checked);
    const checked = items.filter((i) => i.checked);
    const result = [];
    if (unchecked.length) result.push({ title: `À acheter (${unchecked.length})`, data: unchecked });
    if (checked.length) result.push({ title: `Dans le panier ✓ (${checked.length})`, data: checked, done: true });
    return result;
  }, [items]);

  const onToggle = async (id) => {
    const updated = await toggleCourseItem(id);
    setItems(updated);
  };

  const onDelete = async (id) => {
    const updated = await supprimerCourseItem(id);
    setItems(updated);
  };

  const onViderChecked = () => {
    Alert.alert('Vider le panier', 'Supprimer tous les articles cochés ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: async () => { const u = await viderChecked(); setItems(u); } },
    ]);
  };

  const onViderTout = () => {
    Alert.alert('Vider la liste', 'Supprimer TOUTE la liste de courses ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Tout supprimer', style: 'destructive', onPress: async () => { const u = await viderTout(); setItems(u); } },
    ]);
  };

  const checkedCount = items.filter((i) => i.checked).length;

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => onToggle(item.id)} activeOpacity={0.7}>
      <View style={[styles.checkbox, item.checked && styles.checkboxDone]}>
        {item.checked && <Ionicons name="checkmark" size={14} color="#ffffff" />}
      </View>
      <View style={styles.itemBody}>
        <Text style={[styles.itemName, item.checked && styles.itemNameDone]} numberOfLines={1}>
          {item.ingredient}
        </Text>
        {item.mesure ? (
          <Text style={styles.itemMesure}>{item.mesure}</Text>
        ) : null}
        <Text style={styles.itemMeal}>{item.mealName}</Text>
      </View>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(item.id)}>
        <Ionicons name="trash-outline" size={16} color={colors.textSubtle} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section }) => (
    <View style={[styles.sectionHeader, section.done && styles.sectionHeaderDone]}>
      <Text style={[styles.sectionTitle, section.done && styles.sectionTitleDone]}>
        {section.title}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.title}>Liste de courses 🛒</Text>
          <Text style={styles.subtitle}>{items.length} article{items.length !== 1 ? 's' : ''}</Text>
        </View>
        {items.length > 0 && (
          <TouchableOpacity style={styles.clearBtn} onPress={onViderTout}>
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
          </TouchableOpacity>
        )}
      </View>

      {/* Progress bar */}
      {items.length > 0 && (
        <View style={styles.progressWrap}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${(checkedCount / items.length) * 100}%` }]} />
          </View>
          <Text style={styles.progressTxt}>{checkedCount}/{items.length} cochés</Text>
        </View>
      )}

      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIconWrap}>
            <Ionicons name="cart-outline" size={52} color={colors.neon} />
          </View>
          <Text style={styles.emptyTitle}>Liste vide</Text>
          <Text style={styles.emptyText}>Ajoutez des ingrédients depuis une fiche recette.</Text>
          <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('Decouverte', { screen: 'CuisinesList' })}>
            <Text style={styles.emptyBtnTxt}>Explorer des recettes</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            stickySectionHeadersEnabled={false}
          />
          {checkedCount > 0 && (
            <TouchableOpacity style={styles.viderCheckedBtn} onPress={onViderChecked}>
              <Ionicons name="checkmark-done-outline" size={16} color={colors.neon} />
              <Text style={styles.viderCheckedTxt}>Vider les articles cochés</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

function createStyles(colors, isDark) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 14,
    },
    backBtn: {
      width: 38, height: 38, borderRadius: 12,
      backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderSubtle,
      justifyContent: 'center', alignItems: 'center',
    },
    headerCenter: { flex: 1, marginHorizontal: 14 },
    title: { fontSize: 20, fontWeight: '900', color: colors.text },
    subtitle: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
    clearBtn: {
      width: 38, height: 38, borderRadius: 12,
      backgroundColor: 'rgba(255,51,102,0.1)',
      borderWidth: 1, borderColor: 'rgba(255,51,102,0.25)',
      justifyContent: 'center', alignItems: 'center',
    },

    progressWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 16,
      gap: 12,
    },
    progressBg: {
      flex: 1, height: 6, backgroundColor: colors.card, borderRadius: 3,
    },
    progressFill: {
      height: 6, borderRadius: 3, backgroundColor: colors.neon,
      shadowColor: colors.neon, shadowOpacity: 0.6, shadowRadius: 4,
    },
    progressTxt: {
      color: colors.neon, fontWeight: '800', fontSize: 12, minWidth: 60, textAlign: 'right',
    },

    list: { paddingHorizontal: 20, paddingBottom: 100 },

    sectionHeader: {
      backgroundColor: colors.bg,
      paddingVertical: 10,
      marginTop: 8,
    },
    sectionHeaderDone: {},
    sectionTitle: {
      fontSize: 13,
      fontWeight: '800',
      color: colors.neon,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
    },
    sectionTitleDone: { color: colors.textMuted },

    item: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 16,
      marginBottom: 10,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      gap: 14,
    },
    checkbox: {
      width: 26, height: 26, borderRadius: 8,
      borderWidth: 2, borderColor: colors.neon,
      justifyContent: 'center', alignItems: 'center',
    },
    checkboxDone: {
      backgroundColor: colors.neon, borderColor: colors.neon,
    },
    itemBody: { flex: 1 },
    itemName: {
      color: colors.text, fontSize: 15, fontWeight: '700',
    },
    itemNameDone: {
      color: colors.textSubtle,
      textDecorationLine: 'line-through',
    },
    itemMesure: {
      color: colors.neon, fontSize: 12, fontWeight: '600', marginTop: 2,
    },
    itemMeal: {
      color: colors.textSubtle, fontSize: 11, marginTop: 3,
    },
    deleteBtn: { padding: 4 },

    viderCheckedBtn: {
      position: 'absolute', bottom: 24, left: 20, right: 20,
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
      gap: 8, backgroundColor: colors.card,
      borderWidth: 1.5, borderColor: colors.neon,
      borderRadius: 16, paddingVertical: 14,
      shadowColor: colors.neon, shadowOpacity: 0.15, shadowRadius: 10, elevation: 4,
    },
    viderCheckedTxt: { color: colors.neon, fontWeight: '800', fontSize: 15 },

    empty: {
      flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40,
    },
    emptyIconWrap: {
      width: 100, height: 100, borderRadius: 50,
      backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.borderSubtle,
      justifyContent: 'center', alignItems: 'center', marginBottom: 24,
    },
    emptyTitle: {
      fontSize: 22, fontWeight: '900', color: colors.text, marginBottom: 8,
    },
    emptyText: {
      fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 22, marginBottom: 28,
    },
    emptyBtn: {
      backgroundColor: colors.neon, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 14,
    },
    emptyBtnTxt: { color: colors.bg, fontWeight: '900', fontSize: 14 },
  });
}
