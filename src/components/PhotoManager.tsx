import { useState } from 'react';
import { Loader2, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { uploadImage } from '@/lib/uploadImage';

interface Props {
  photos: string[];
  /** Krijgt een functie, zodat uploads die na elkaar binnenkomen elkaar niet overschrijven. */
  onChange: (update: (photos: string[]) => string[]) => void;
  onBusy: (busy: boolean) => void;
}

/** Alle foto's van een machine of auto. De eerste is de hoofdfoto. */
const PhotoManager = ({ photos, onChange, onBusy }: Props) => {
  const [progress, setProgress] = useState('');
  const { toast } = useToast();

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const files = Array.from(input.files ?? []);
    if (!files.length) return;
    onBusy(true);
    let failed = 0;
    for (const [i, file] of files.entries()) {
      setProgress(`Foto ${i + 1} van ${files.length} uploaden...`);
      try {
        const url = await uploadImage(file, 'tractors');
        onChange((list) => [...list, url]);
      } catch (error) {
        console.error('Error uploading image:', error);
        failed += 1;
      }
    }
    if (failed) toast({ title: `${failed} foto('s) niet geüpload`, description: 'Probeer het opnieuw.', variant: 'destructive' });
    setProgress('');
    onBusy(false);
    input.value = '';
  };

  return (
    <div>
      <Label>Foto's</Label>
      {photos.length > 0 && (
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
          {photos.map((src, i) => (
            <li key={src} className="rounded-lg border p-2 space-y-2">
              <img src={src} alt={`Foto ${i + 1}`} className="w-full aspect-[4/3] object-cover rounded" />
              <div className="flex items-center justify-between gap-2">
                {i === 0 ? (
                  <span className="text-sm font-semibold">Hoofdfoto</span>
                ) : (
                  <Button type="button" variant="outline" size="sm" aria-label={`Foto ${i + 1} als hoofdfoto`} onClick={() => onChange((l) => [src, ...l.filter((x) => x !== src)])}>
                    Voorop
                  </Button>
                )}
                <Button type="button" variant="ghost" size="icon" aria-label={`Foto ${i + 1} weghalen`} onClick={() => onChange((l) => l.filter((x) => x !== src))}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className={`mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-md border border-dashed border-gray-400 font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-ink ${progress ? 'pointer-events-none opacity-60' : ''}`}>
        {progress ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        <span aria-live="polite">{progress || "Foto's toevoegen"}</span>
        <input type="file" accept="image/*" multiple className="sr-only" disabled={Boolean(progress)} onChange={upload} />
      </label>
    </div>
  );
};

export default PhotoManager;
