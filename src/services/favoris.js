import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase, supabasePret } from './supabase';

const LOCAL_KEY = '@saveurs_favoris_local';

function client() {
  if (!supabasePret || !supabase) {
    throw new Error('Supabase non configuré (EXPO_PUBLIC_SUPABASE_URL / KEY).');
  }
  return supabase;
}

export async function listerFavoris(userId) {
  const activeUserId = userId || 'anonymous';

  if (supabasePret && supabase) {
    try {
      const { data, error } = await supabase
        .from('favoris')
        .select('*')
        .eq('user_id', activeUserId)
        .order('cree_le', { ascending: false });
      if (!error) {
        return data ?? [];
      }
      console.warn("Supabase listerFavoris failed, falling back to local storage:", error);
    } catch (e) {
      console.warn("Supabase listerFavoris throwed, falling back to local storage:", e);
    }
  }

  // Fallback to AsyncStorage
  try {
    const raw = await AsyncStorage.getItem(LOCAL_KEY);
    const localList = raw ? JSON.parse(raw) : [];
    return localList.filter((f) => f.user_id === activeUserId);
  } catch (e) {
    console.error("Error loading local favorites:", e);
    return [];
  }
}

export async function ajouterFavori(userId, plat) {
  const platId = String(plat.idMeal ?? plat);
  const activeUserId = userId || 'anonymous';

  if (supabasePret && supabase) {
    try {
      const { data, error } = await supabase
        .from('favoris')
        .insert({ user_id: activeUserId, plat_id: platId })
        .select()
        .single();
      if (!error) {
        return data;
      }
      if (error.code === '23505') return null; // duplicate key constraint
      console.warn("Supabase ajouterFavori failed, falling back to local storage:", error);
    } catch (e) {
      console.warn("Supabase ajouterFavori throwed, falling back to local storage:", e);
    }
  }

  // Fallback to AsyncStorage
  try {
    const raw = await AsyncStorage.getItem(LOCAL_KEY);
    const localList = raw ? JSON.parse(raw) : [];
    
    // Check if duplicate exists locally
    const exists = localList.some((f) => f.user_id === activeUserId && f.plat_id === platId);
    if (exists) return null;

    const newFav = {
      id: `local_${activeUserId}_${platId}_${Date.now()}`,
      user_id: activeUserId,
      plat_id: platId,
      cree_le: new Date().toISOString(),
    };

    const updatedList = [...localList, newFav];
    await AsyncStorage.setItem(LOCAL_KEY, JSON.stringify(updatedList));
    return newFav;
  } catch (e) {
    console.error("Error adding local favorite:", e);
    return null;
  }
}

export async function supprimerFavori(id) {
  const idStr = String(id);

  if (supabasePret && supabase && !idStr.startsWith('local_')) {
    try {
      const { error } = await supabase.from('favoris').delete().eq('id', id);
      if (!error) return;
      console.warn("Supabase supprimerFavori failed, trying local fallback:", error);
    } catch (e) {
      console.warn("Supabase supprimerFavori throwed:", e);
    }
  }

  // Local deletion
  try {
    const raw = await AsyncStorage.getItem(LOCAL_KEY);
    const localList = raw ? JSON.parse(raw) : [];
    const updated = localList.filter((f) => String(f.id) !== idStr);
    await AsyncStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Error deleting local favorite by ID:", e);
  }
}

export async function supprimerFavoriParPlat(userId, platId) {
  const activeUserId = userId || 'anonymous';
  const platIdStr = String(platId);

  if (supabasePret && supabase) {
    try {
      const { error } = await supabase
        .from('favoris')
        .delete()
        .eq('user_id', activeUserId)
        .eq('plat_id', platIdStr);
      if (!error) {
        // Synchronize local store as well just in case
        try {
          const raw = await AsyncStorage.getItem(LOCAL_KEY);
          const localList = raw ? JSON.parse(raw) : [];
          const updated = localList.filter((f) => !(f.user_id === activeUserId && f.plat_id === platIdStr));
          await AsyncStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
        } catch {}
        return;
      }
      console.warn("Supabase supprimerFavoriParPlat failed, falling back to local:", error);
    } catch (e) {
      console.warn("Supabase supprimerFavoriParPlat throwed:", e);
    }
  }

  // Fallback local deletion
  try {
    const raw = await AsyncStorage.getItem(LOCAL_KEY);
    const localList = raw ? JSON.parse(raw) : [];
    const updated = localList.filter((f) => !(f.user_id === activeUserId && f.plat_id === platIdStr));
    await AsyncStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Error deleting local favorite by plat_id:", e);
  }
}

export async function favoriExiste(userId, platId) {
  const activeUserId = userId || 'anonymous';
  const platIdStr = String(platId);

  if (supabasePret && supabase) {
    try {
      const { data, error } = await supabase
        .from('favoris')
        .select('id')
        .eq('user_id', activeUserId)
        .eq('plat_id', platIdStr)
        .maybeSingle();
      if (!error) {
        return data?.id ?? null;
      }
      console.warn("Supabase favoriExiste failed, falling back to local storage:", error);
    } catch (e) {
      console.warn("Supabase favoriExiste throwed, falling back to local storage:", e);
    }
  }

  // Fallback to AsyncStorage
  try {
    const raw = await AsyncStorage.getItem(LOCAL_KEY);
    const localList = raw ? JSON.parse(raw) : [];
    const found = localList.find((f) => f.user_id === activeUserId && f.plat_id === platIdStr);
    return found?.id ?? null;
  } catch (e) {
    console.error("Error checking local favorite status:", e);
    return null;
  }
}
