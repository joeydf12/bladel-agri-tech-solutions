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

/** Paaszondag (Gregoriaanse kalender), als UTC-datum. */
const easterSunday = (year: number) => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(year, month - 1, day);
};

/** Nederlandse feestdag die op een werkdag kan vallen. Controleer met de eigenaren of ze dan dicht zijn. */
export const isHoliday = (year: number, month: number, day: number) => {
  const date = Date.UTC(year, month - 1, day);
  // Koningsdag schuift naar 26 april als de 27e een zondag is
  const kingsDay = new Date(Date.UTC(year, 3, 27)).getUTCDay() === 0 ? 26 : 27;
  const fixed = [`1-1`, `4-${kingsDay}`, '12-25', '12-26'];
  // Goede Vrijdag en 5 mei tellen niet mee: dan zijn veel bedrijven gewoon open
  const afterEaster = [1, 39, 50]; // tweede paasdag, hemelvaart, tweede pinksterdag
  return fixed.includes(`${month}-${day}`) || afterEaster.some((n) => easterSunday(year) + n * 86_400_000 === date);
};

const amsterdam = (now: Date) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  return (type: string) => parts.find((p) => p.type === type)?.value ?? '';
};

export const isHolidayToday = (now = new Date()) => {
  const get = amsterdam(now);
  return isHoliday(Number(get('year')), Number(get('month')), Number(get('day')));
};

/** Open of gesloten op basis van de tijd in Nederland (ma-vr 7:30-17:00, niet op feestdagen). */
export const isOpenNow = (now = new Date()) => {
  const get = amsterdam(now);
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  return !['Sat', 'Sun'].includes(get('weekday')) && !isHolidayToday(now) && minutes >= 450 && minutes < 1020;
};
