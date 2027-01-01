import { Mail, MessageCircle, Phone } from 'lucide-react';
import { siteConfig, getPhoneHref } from '@/config/site';
import { mailHref, track, whatsappHref } from '@/lib/contact';

const base = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-lg transition-colors';

/** Bellen en WhatsApp; zolang die nummers ontbreken blijft e-mail over. */
const ContactButtons = ({ message = 'Hallo, ik heb een vraag.' }: { message?: string }) => {
  const wa = whatsappHref(message);
  const { phone } = siteConfig.contact;
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {phone && (
        <a href={getPhoneHref(phone)} onClick={() => track('bel_klik')} className={`${base} bg-agri-red text-white hover:bg-red-700`}>
          <Phone className="h-5 w-5" /> Bel ons
        </a>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_klik')} className={`${base} bg-green-700 text-white hover:bg-green-800`}>
          <MessageCircle className="h-5 w-5" /> WhatsApp
        </a>
      )}
      {(!phone || !wa) && (
        <a href={mailHref('Vraag via de website', message)} className={`${base} bg-white text-agri-green border-2 border-agri-green hover:bg-gray-50`}>
          <Mail className="h-5 w-5" /> Mail ons
        </a>
      )}
    </div>
  );
};

export default ContactButtons;
