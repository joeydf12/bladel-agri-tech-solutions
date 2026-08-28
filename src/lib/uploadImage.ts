import { supabase } from '@/integrations/supabase/client';

// Uploadt een afbeelding naar de 'media' storage bucket en geeft de publieke URL terug.
// De bucket + policies worden aangemaakt door de migratie 20260827090000_add_storage_bucket.sql.
export const uploadImage = async (file: File, folder: 'tractors' | 'products'): Promise<string> => {
  const extension = file.name.split('.').pop();
  const fileName = `${folder}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage.from('media').upload(fileName, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (error) throw error;

  const { data } = supabase.storage.from('media').getPublicUrl(fileName);
  return data.publicUrl;
};
