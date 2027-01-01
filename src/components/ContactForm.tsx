import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { mailHref, track, whatsappHref } from '@/lib/contact';

/** Zonder server: opent WhatsApp of het mailprogramma met het bericht al ingevuld. */
const ContactForm = () => {
  const [form, setForm] = useState({ naam: '', telefoon: '', bericht: '' });
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });
  const viaWhatsapp = whatsappHref('') !== null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Naam: ${form.naam}\nTelefoon: ${form.telefoon}\n\n${form.bericht}`;
    track('formulier');
    window.location.href = whatsappHref(text) ?? mailHref('Aanvraag via de website', text);
  };

  return (
    <form onSubmit={submit} className="space-y-4 bg-agri-cream rounded-xl p-6">
      <h3 className="text-2xl font-bold text-agri-green">Stuur een aanvraag</h3>
      <div><Label htmlFor="naam">Naam</Label><Input id="naam" required value={form.naam} onChange={set('naam')} /></div>
      <div><Label htmlFor="telefoon">Telefoon</Label><Input id="telefoon" type="tel" required value={form.telefoon} onChange={set('telefoon')} /></div>
      <div>
        <Label htmlFor="bericht">Waar gaat het om? (machine of auto)</Label>
        <Textarea id="bericht" required rows={4} value={form.bericht} onChange={set('bericht')} />
      </div>
      <Button type="submit" className="w-full bg-agri-red hover:bg-red-700 text-white">
        {viaWhatsapp ? 'Verstuur via WhatsApp' : 'Verstuur via e-mail'}
      </Button>
      <p className="text-sm text-gray-600">Uw bericht wordt klaargezet; u verstuurt het zelf. Een foto kunt u daar toevoegen.</p>
    </form>
  );
};

export default ContactForm;
