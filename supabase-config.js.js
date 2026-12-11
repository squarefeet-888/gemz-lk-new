/* Public browser configuration only.
   Create your own Supabase project and replace the two placeholder values below.
   Never put a service_role key or database password in this file. */
window.GEMZ_SUPABASE_CONFIG = {
  url: 'https://jrroxfljcaadiqirosrk.supabase.co',
  anonKey: 'sb_publishable_gd4N8UzjSJHEnQtBfsOdfQ_smZN_ocQ'
};
window.GEMZ_SUPABASE_READY = null;
window.GEMZ_GET_SUPABASE = () => {
  const config = window.GEMZ_SUPABASE_CONFIG;
  if (!config?.url || !config?.anonKey || config.url.includes('YOUR-PROJECT-REF') || config.anonKey.includes('YOUR_')) return Promise.resolve(null);
  if (!window.GEMZ_SUPABASE_READY) {
    window.GEMZ_SUPABASE_READY = import('https://esm.sh/@supabase/supabase-js@2')
      .then(({ createClient }) => {
        window.GEMZ_SUPABASE = createClient(config.url, config.anonKey, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
        return window.GEMZ_SUPABASE;
      })
      .catch(error => {
        console.warn('Gemz Supabase authentication is unavailable.', error);
        return null;
      });
  }
  return window.GEMZ_SUPABASE_READY;
};
