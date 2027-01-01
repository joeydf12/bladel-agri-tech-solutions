import { supabase } from '@/integrations/supabase/client';

const MAX_SIDE = 1600;

// Telefoonfoto's zijn vaak 4-10 MB. Verklein ze in de browser naar maximaal 1600 px,
// zodat de site snel blijft. Lukt dat niet (onbekend formaat), dan gaat het origineel mee.
export const shrinkImage = async (file: File): Promise<File> => {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.fillStyle = '#fff'; // doorzichtige PNG's niet zwart maken
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    if (!blob || (scale === 1 && blob.size >= file.size)) return file;
    return new File([blob], 'foto.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
};

// Uploadt een afbeelding naar de 'media' storage bucket en geeft de publieke URL terug.
// De bucket + policies worden aangemaakt door de migratie 20260827090000_add_storage_bucket.sql.
export const uploadImage = async (file: File, folder: 'tractors' | 'products'): Promise<string> => {
  const upload = await shrinkImage(file);
  const extension = upload.name.split('.').pop();
  const fileName = `${folder}/${crypto.randomUUID()}.${extension}`;

  // De bestandsnaam is uniek, dus de foto mag lang in de cache blijven.
  const { error } = await supabase.storage.from('media').upload(fileName, upload, {
    cacheControl: '31536000',
    upsert: false,
  });

  if (error) throw error;

  const { data } = supabase.storage.from('media').getPublicUrl(fileName);
  return data.publicUrl;
};
