import { siteConfig } from '@/config/site';

export const whatsappHref = (text: string) =>
  siteConfig.contact.whatsapp
    ? `https://wa.me/31${siteConfig.contact.whatsapp.replace(/\D/g, '').replace(/^0/, '')}?text=${encodeURIComponent(text)}`
    : null;

export const mailHref = (subject: string, body = '') =>
  `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const routeHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`
)}`;

/** Meet klikken; doet niets zolang Google Analytics niet geladen is (dus zonder toestemming). */
export const track = (event: 'bel_klik' | 'whatsapp_klik' | 'formulier') => {
  window.dataLayer?.push(
    // gtag verwacht een arguments-object
    (function (..._args: unknown[]) { return arguments; })('event', event)
  );
};

/** Open of gesloten op basis van de tijd in Nederland (ma-vr 7:30-17:00). */
export const isOpenNow = (now = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  return !['Sat', 'Sun'].includes(get('weekday')) && minutes >= 450 && minutes < 1020;
};
