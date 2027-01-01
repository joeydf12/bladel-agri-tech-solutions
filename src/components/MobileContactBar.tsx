import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig, getPhoneHref } from '@/config/site';
import { mailHref, routeHref, track, whatsappHref } from '@/lib/contact';

const item = 'flex-1 flex flex-col items-center py-2 text-xs font-semibold';

const MobileContactBar = () => {
  const wa = whatsappHref('Hallo, ik heb een vraag.');
  const { phone } = siteConfig.contact;
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 flex bg-agri-green text-white border-t-2 border-agri-red">
      {phone && (
        <a href={getPhoneHref(phone)} onClick={() => track('bel_klik')} className={item}><Phone className="h-5 w-5" />Bellen</a>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_klik')} className={item}><MessageCircle className="h-5 w-5" />WhatsApp</a>
      )}
      {(!phone || !wa) && (
        <a href={mailHref('Vraag via de website')} className={item}><Mail className="h-5 w-5" />Mail</a>
      )}
      <a href={routeHref} target="_blank" rel="noreferrer" className={item}><MapPin className="h-5 w-5" />Route</a>
    </div>
  );
};

export default MobileContactBar;
