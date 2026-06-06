import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const supabasePret = Boolean(url && anonKey);

/**
 * Table SQL suggérée (à exécuter dans Supabase SQL Editor) :
 *
 * create table public.favoris (
 *   id uuid primary key default gen_random_uuid(),
 *   user_id text not null,
 *   plat_id text not null,
 *   cree_le timestamptz not null default now(),
 *   unique (user_id, plat_id)
 * );
 * alter table public.favoris enable row level security;
 * create policy "Lecture anon par user_id" on public.favoris
 *   for select using (true);
 * create policy "Insert anon" on public.favoris for insert with check (true);
 * create policy "Delete anon" on public.favoris for delete using (true);
 * -- Adapter les policies selon votre modèle de sécurité (souvent service role ou auth.uid()).
 */
export const supabase = supabasePret
  ? createClient(url, anonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;
