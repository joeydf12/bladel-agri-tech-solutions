// Centrale bedrijfsgegevens. Pas hier de echte gegevens aan zodra ze bekend zijn —
// dit bestand wordt overal op de site gebruikt (header, footer, contact, structured data).

export const siteConfig = {
  name: "VOF van Bladel",
  since: 1983,
  url: "https://www.vofvanbladel.nl", // TODO: aanpassen naar het echte domein zodra bekend

  contact: {
    // TODO: vul het echte telefoonnummer in, bv. "0416123456"
    phone: "",
    phoneDisplay: "Telefoonnummer volgt", // wat er getoond wordt zolang phone leeg is
    // TODO: vul het echte spoednummer in
    emergencyPhone: "",
    emergencyPhoneDisplay: "Spoednummer volgt",
    // TODO: WhatsApp-nummer, bv. "0612345678". Zodra ingevuld verschijnen de WhatsApp-knoppen.
    whatsapp: "",
    email: "info@vofvanbladel.nl",
    serviceEmail: "service@vofvanbladel.nl",
  },

  address: {
    street: "Bernsestraat 13",
    postalCode: "5253 AB",
    city: "Herpt",
    country: "Nederland",
  },

  hours: {
    weekdays: "7:30 - 17:00",
    saturday: "Op afspraak",
    sunday: "Gesloten",
    emergency: "24/7 bereikbaar",
  },

  legal: {
    // TODO: invullen zodra bekend
    kvk: "",
    btw: "",
  },
};

export const getPhoneHref = (phone: string) => `tel:+31${phone.replace(/^0/, "")}`;
