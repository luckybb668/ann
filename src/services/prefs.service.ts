import { supabase } from '../lib/supabase';
import { Prefs } from '../types/data';

export const PrefsService = {
  async get() {
    const { data, error } = await supabase.from('user_prefs').select('*').single();
    if (error && error.code !== 'PGRST116') throw error; // PGRST116: no rows
    return data as (Prefs & { user_id: string }) | null;
  },

  async upsert(prefs: Prefs) {
    const { data, error } = await supabase
      .from('user_prefs')
      .upsert({
        theme: prefs.theme,
        language: prefs.language,
        currency: prefs.currency,
        privacy_mode: !!prefs.privacyMode,
        biometric_lock: !!prefs.biometricLock,
        analytics_opt_in: !!prefs.analyticsOptIn,
        notifications: prefs.notifications ?? {},
        vip: prefs.vip ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};