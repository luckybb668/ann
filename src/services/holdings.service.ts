import { supabase } from '../lib/supabase';
import { Web2Holding, Web3Holding } from '../types/data';

export const HoldingsService = {
  async listWeb2() {
    const { data, error } = await supabase.from('web2_holdings').select('*').order('updated_at', { ascending: false });
    if (error) throw error;
    return data as any as Web2Holding[];
  },
  async listWeb3() {
    const { data, error } = await supabase.from('web3_holdings').select('*').order('updated_at', { ascending: false });
    if (error) throw error;
    return data as any as Web3Holding[];
  },
};