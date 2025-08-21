import { supabase } from '../lib/supabase';
import { Tx } from '../types/data';

export const TxService = {
  async list() {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('date', { ascending: false })
      .limit(200);
    if (error) throw error;
    return data;
  },

  async create(payload: Tx) {
    const { data, error } = await supabase
      .from('transactions')
      .insert({
        type: payload.type,
        amount: payload.amount,
        category_id: payload.categoryId ?? null,
        note: payload.note ?? null,
        date: payload.date,
        time: payload.time ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id: string) {
    const { error } = await supabase.from('transactions').delete().eq('id', id);
    if (error) throw error;
  },
};