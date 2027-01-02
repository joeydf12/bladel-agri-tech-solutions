// Centrale bedrijfsgegevens. Pas hier de echte gegevens aan zodra ze bekend zijn —
// dit bestand wordt overal op de site gebruikt (header, footer, contact, structured data).

export const siteConfig = {
  name: "VOF van Bladel",
  since: 1983,
  url: "https://www.vofvanbladel.nl", // TODO: aanpassen naar het echte domein zodra bekend

  contact: {
    // Gevonden in openbare bedrijvengidsen; laat de eigenaren dit bevestigen
    phone: "0416-662255",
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
    postalCode: "5255 PA", // volgens het handelsregister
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
    kvk: "57262071",
    btw: "",
  },
};

export const getPhoneHref = (phone: string) => `tel:+31${phone.replace(/\D/g, "").replace(/^0/, "")}`;
