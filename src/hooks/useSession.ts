// src/hooks/useSession.ts
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';

const KEY_GUEST = 'AR_GUEST';

export function useSessionGate() {
  const [booted, setBooted] = useState(false);
  const [allowEnter, setAllowEnter] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const g = await AsyncStorage.getItem(KEY_GUEST);
        if (g === '1') { setAllowEnter(true); return; }
        const { data } = await supabase.auth.getSession();
        if (data?.session) { setAllowEnter(true); return; }
        setAllowEnter(false);
      } finally {
        setBooted(true);
      }
    })();
  }, []);

  return { booted, allowEnter, setAllowEnter };
}
