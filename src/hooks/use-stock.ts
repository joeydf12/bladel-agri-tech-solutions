import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Machine, visibleStock } from '@/lib/stock';

export const useStock = () =>
  useQuery({
    queryKey: ['stock'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tractors')
        .select('*')
        .eq('is_available', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return visibleStock(data as unknown as Machine[]);
    },
  });
