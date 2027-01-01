import { useRef, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Upload } from 'lucide-react';
import { uploadImage } from '@/lib/uploadImage';
import { useToast } from '@/components/ui/use-toast';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  folder: 'tractors' | 'products';
  onChange: (url: string) => void;
  onBusy?: (busy: boolean) => void;
}

const ImageUploadField = ({ label, value, folder, onChange, onBusy }: ImageUploadFieldProps) => {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    onBusy?.(true);
    try {
      const url = await uploadImage(file, folder);
      onChange(url);
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: 'Upload mislukt',
        description: 'Er is iets misgegaan bij het uploaden van de afbeelding.',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
      onBusy?.(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <Label>{label}</Label>
      <div className="flex items-start gap-4 mt-1">
        {value && (
          <img
            src={value}
            alt="Voorbeeld"
            className="h-20 w-20 object-cover rounded-lg border border-gray-200 flex-shrink-0"
          />
        )}
        <div className="flex-1 space-y-2">
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Afbeelding-URL of upload hieronder"
          />
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id={`upload-${label}`}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Upload className="h-4 w-4 mr-2" />
            )}
            {uploading ? 'Uploaden...' : 'Foto uploaden'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ImageUploadField;
