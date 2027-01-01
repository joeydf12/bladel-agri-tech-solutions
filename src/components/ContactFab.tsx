import { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { siteConfig, getPhoneHref } from '@/config/site';
import { mailHref, routeHref, track, whatsappHref } from '@/lib/contact';

const item = 'flex items-center gap-3 px-4 py-3 font-semibold text-agri-green hover:bg-gray-50';

/** Ronde contactknop rechtsonder (alleen op telefoon en tablet). */
const ContactFab = () => {
  const [open, setOpen] = useState(false);
  const wa = whatsappHref('Hallo, ik heb een vraag.');
  const { phone } = siteConfig.contact;
  // Tijdens het omlaag scrollen uit beeld, zodat de knop geen tekst bedekt
  const [hidden, setHidden] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 200);
      if (y > last) setOpen(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div ref={box} className={`xl:hidden fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 transition-transform focus-within:translate-y-0 ${hidden ? 'translate-y-24' : ''}`}>
      {open && (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden min-w-[200px]" onClick={() => setOpen(false)}>
          {phone && <a href={getPhoneHref(phone)} onClick={() => track('bel_klik')} className={item}><Phone className="h-5 w-5" />Bellen</a>}
          {wa && <a href={wa} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_klik')} className={item}><MessageCircle className="h-5 w-5" />WhatsApp</a>}
          <a href={mailHref('Vraag via de website')} className={item}><Mail className="h-5 w-5" />Mailen</a>
          <a href={routeHref} target="_blank" rel="noreferrer" className={item}><MapPin className="h-5 w-5" />Route</a>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Contactmenu sluiten' : 'Contact opnemen'}
        aria-expanded={open}
        className="h-14 w-14 rounded-full bg-agri-red text-white shadow-xl flex items-center justify-center"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
};

export default ContactFab;
