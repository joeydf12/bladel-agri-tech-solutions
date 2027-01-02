// Controleer deze antwoorden met de eigenaren. Alleen zetten wat zeker klopt.
import { siteConfig } from '@/config/site';

const { address, hours, contact } = siteConfig;

const where: [string, string] = [
  'Waar zit VOF van Bladel?',
  `Aan de ${address.street}, ${address.postalCode} ${address.city}, in de gemeente Heusden.`,
];
const open: [string, string] = [
  'Wanneer zijn jullie open?',
  `Maandag tot en met vrijdag van ${hours.weekdays.replace(' - ', ' tot ')} uur. Zaterdag op afspraak, zondag gesloten.`,
];
const reach: [string, string] = [
  'Hoe maak ik een afspraak?',
  `${contact.phone ? `Bel ${contact.phone} of mail` : 'Mail'} naar ${contact.email}. Vertel om welke machine of auto het gaat.`,
];

export const faq = {
  landbouw: [
    ['Welke merken tractoren en machines kennen jullie?', 'We werken onder andere met McCormick, Zetor, Claas, Amazone en Fella. Staat uw merk er niet bij, vraag het dan even.'],
    where, open, reach,
  ],
  tuin: [
    ['Kan ik mijn grasmaaier of tuinmachine laten repareren?', 'Ja. We repareren en onderhouden tuinmachines, parkmachines en grondverzetmachines, waaronder gazonmaaiers van Stiga.'],
    where, open, reach,
  ],
  auto: [
    ['Kan ik bij jullie terecht voor de APK?', "Ja, voor de APK en het onderhoud van personenauto's en lichte bedrijfsauto's."],
    where, open, reach,
  ],
  contact: [where, open, reach],
} satisfies Record<string, [string, string][]>;
