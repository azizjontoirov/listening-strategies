/**
 * Supabase Cloud Connection Configuration
 * Paste your Supabase Project URL and Publishable/Anon Key below to enable:
 * - Real cloud accounts (sign up / sign in across phone & laptop)
 * - Real-time Owner Admin user analytics, remote Pro grant & 1-click remote Pro revoke
 * - Server-enforced single-use Pro activation keys
 * - Automatic cloud sync of progress, highlights & Keyword Notebook (Mashq Daftari)
 */

export const SUPABASE_CONFIG = {
  URL: 'https://xivgcebsxrpbqhzvqacm.supabase.co',
  ANON_KEY: 'sb_publishable_71RIz1jRGIaVQWS3qjbIGA_bb81tCBJ',
};

let clientPromise = null;

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_CONFIG.URL && SUPABASE_CONFIG.ANON_KEY);
}

export async function getSupabase() {
  if (!isSupabaseConfigured()) return null;
  if (!clientPromise) {
    clientPromise = import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm')
      .then(({ createClient }) => createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      }))
      .catch((err) => {
        console.warn('Supabase SDK failed to load, falling back to local mode:', err);
        return null;
      });
  }
  return clientPromise;
}
