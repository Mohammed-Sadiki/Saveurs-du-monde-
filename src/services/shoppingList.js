/**
 * Shopping List Service
 * Manage a persistent grocery list using AsyncStorage
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@saveurs_shopping_list';

/** Load full shopping list */
export async function listerCourses() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** Add ingredients to shopping list (from a meal) */
export async function ajouterIngredients(mealId, mealName, ingredients) {
  try {
    const existing = await listerCourses();
    const newItems = ingredients.map((ing, i) => ({
      id: `${mealId}_${i}_${Date.now()}`,
      mealId,
      mealName,
      ingredient: ing.ingredient,
      mesure: ing.mesure,
      checked: false,
      addedAt: new Date().toISOString(),
    }));
    // Avoid duplicates for same meal+ingredient combo
    const filtered = existing.filter(
      (e) => !newItems.some((n) => n.mealId === e.mealId && n.ingredient === e.ingredient)
    );
    const updated = [...filtered, ...newItems];
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

/** Toggle checked state of a shopping item */
export async function toggleCourseItem(id) {
  try {
    const existing = await listerCourses();
    const updated = existing.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

/** Remove a single item */
export async function supprimerCourseItem(id) {
  try {
    const existing = await listerCourses();
    const updated = existing.filter((item) => item.id !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

/** Clear all checked items */
export async function viderChecked() {
  try {
    const existing = await listerCourses();
    const updated = existing.filter((item) => !item.checked);
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

/** Clear entire list */
export async function viderTout() {
  try {
    await AsyncStorage.removeItem(KEY);
    return [];
  } catch {
    return [];
  }
}
