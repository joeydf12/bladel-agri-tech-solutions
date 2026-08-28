import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/config/site';

// Structured data (JSON-LD) zodat Google een bedrijfspaneel kan tonen
// (adres, openingstijden, telefoonnummer) in de zoekresultaten en Maps.
const LocalBusinessSchema = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: siteConfig.name,
    image: `${siteConfig.url}/images/logovofvbladel.png`,
    url: siteConfig.url,
    telephone: siteConfig.contact.phone || undefined,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.postalCode,
      addressLocality: siteConfig.address.city,
      addressCountry: 'NL',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:30',
        closes: '17:00',
      },
    ],
    foundingDate: `${siteConfig.since}`,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

export default LocalBusinessSchema;
