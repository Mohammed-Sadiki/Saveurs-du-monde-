import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import * as Google from 'expo-auth-session/providers/google';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@saveurs_auth_user';

const AuthContext = createContext(null);

async function fetchGoogleProfile(accessToken) {
  const res = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error('Profil Google inaccessible');
  const json = await res.json();
  return {
    id: json.id,
    email: json.email,
    name: json.name,
    picture: json.picture,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
  const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const androidClientId = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: webClientId || undefined,
    iosClientId: iosClientId || undefined,
    androidClientId: androidClientId || undefined,
  });

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch {
        /* ignore */
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (response?.type !== 'success') return;
      const token = response.authentication?.accessToken;
      if (!token) return;
      try {
        const profile = await fetchGoogleProfile(token);
        setUser(profile);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      } catch {
        /* ignore */
      }
    })();
  }, [response]);

  const promptGoogleSignIn = useCallback(async () => {
    if (!webClientId && !iosClientId && !androidClientId) {
      throw new Error(
        'Configurez EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID (et iOS/Android si besoin) dans un fichier .env'
      );
    }
    await promptAsync();
  }, [promptAsync, webClientId, iosClientId, androidClientId]);

  const signOut = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const updateUser = useCallback(async (updatedProfile) => {
    setUser(updatedProfile);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProfile));
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      googleRequestReady: Boolean(request),
      promptGoogleSignIn,
      signOut,
      updateUser,
    }),
    [user, ready, request, promptGoogleSignIn, signOut, updateUser]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return ctx;
}
