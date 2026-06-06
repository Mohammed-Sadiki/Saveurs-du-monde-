import { Platform } from 'react-native';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

/**
 * Flux du cours (§9.4) : canal Android, permissions, token Expo Push à envoyer au serveur.
 * Retourne null sur émulateur, permission refusée, ou si le projectId EAS est absent (build sans EAS).
 */
export async function enregistrerDevicePourPush() {
  if (Platform.OS === 'web') return null;
  if (!Device.isDevice) {
    console.warn('[notifications] Push : appareil physique requis (émulateur non pris en charge).');
    return null;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
    });
  }

  const { status: existant } = await Notifications.getPermissionsAsync();
  let final = existant;
  if (existant !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    final = status;
  }
  if (final !== 'granted') return null;

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;

  try {
    const token = await Notifications.getExpoPushTokenAsync(
      projectId ? { projectId } : undefined
    );
    return token.data;
  } catch (e) {
    console.warn('[notifications] Impossible d’obtenir le token Expo Push :', e?.message ?? e);
    return null;
  }
}

let initialise = false;

export async function getNotificationsStatus() {
  if (Platform.OS === 'web') return false;
  try {
    const val = await AsyncStorage.getItem('@saveurs_notifs_enabled');
    return val !== 'false'; // true par défaut
  } catch {
    return true;
  }
}

export async function setNotificationsStatus(enabled) {
  if (Platform.OS === 'web') return;
  try {
    await AsyncStorage.setItem('@saveurs_notifs_enabled', String(enabled));
    if (enabled) {
      await initNotificationsQuotidiennes(true);
    } else {
      await Notifications.cancelAllScheduledNotificationsAsync();
      initialise = false;
    }
  } catch (e) {
    console.warn('[notifications] Impossible d’enregistrer le statut :', e);
  }
}

export async function initNotificationsQuotidiennes(force = false) {
  if (initialise && !force) return;
  if (Platform.OS === 'web') return;

  try {
    const enabled = await getNotificationsStatus();
    if (!enabled) {
      await Notifications.cancelAllScheduledNotificationsAsync();
      initialise = false;
      return;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('recette', {
        name: 'Rappels recettes',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#f5a623',
      });
    }

    const { status: existant } = await Notifications.getPermissionsAsync();
    let statut = existant;
    if (existant !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      statut = status;
    }
    if (statut !== 'granted') return;

    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "N'oubliez pas votre recette du jour !",
        body: 'Ouvrez Saveurs du Monde et découvrez une nouvelle inspiration.',
        sound: true,
        ...(Platform.OS === 'android' ? { channelId: 'recette' } : {}),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 9,
        minute: 0,
      },
    });

    initialise = true;
  } catch (e) {
    console.warn('[notifications] Erreur d’initialisation :', e);
  }
}

/**
 * §9.6 — Réagir aux notifications (premier plan + clic).
 * Si la payload contient idMeal ou id, navigation vers l’écran détail du plat.
 */
export function installerEcouteursNotifications(navigationRef) {
  const subRecue = Notifications.addNotificationReceivedListener((notif) => {
    if (__DEV__) console.log('[notifications] Reçue au premier plan :', notif.request.identifier);
  });

  const naviguerVersPlat = (data) => {
    const idMeal = data?.idMeal ?? data?.id;
    if (idMeal == null || !navigationRef.isReady()) return;
    navigationRef.navigate('Decouverte', {
      screen: 'MealDetail',
      params: { idMeal },
    });
  };

  const ouvrirSiPayloadPlat = (response) => {
    const data = response?.notification?.request?.content?.data || {};
    const idMeal = data?.idMeal ?? data?.id;
    if (idMeal == null) return;
    if (navigationRef.isReady()) {
      naviguerVersPlat(data);
      return;
    }
    const unsubscribe = navigationRef.addListener('state', () => {
      if (navigationRef.isReady()) {
        naviguerVersPlat(data);
        unsubscribe();
      }
    });
  };

  const subCliquee = Notifications.addNotificationResponseReceivedListener(
    (response) => {
      ouvrirSiPayloadPlat(response);
    }
  );

  Notifications.getLastNotificationResponseAsync().then((response) => {
    if (response) ouvrirSiPayloadPlat(response);
  });

  return () => {
    subRecue.remove();
    subCliquee.remove();
  };
}
