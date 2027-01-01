import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { siteConfig } from '@/config/site';

// TODO: dit is een sjabloon-privacybeleid, geen juridisch document.
// Laat dit controleren/aanvullen (bijv. door de Autoriteit Persoonsgegevens-checklist te volgen
// of een jurist) voordat je het als definitief beschouwt. Vul in elk geval KvK/BTW in via
// src/config/site.ts en check of er daadwerkelijk analytische cookies gebruikt worden.
const Privacybeleid = () => {
  return (
    <Layout>
      <Seo
        title="Privacybeleid"
        description="Privacybeleid van VOF van Bladel: hoe wij omgaan met persoonsgegevens en cookies."
        path="/privacybeleid"
      />
      <section className="bg-gradient-to-r from-ink to-ink text-white pb-10 md:pb-16">
        <Breadcrumbs items={[{ label: 'Privacybeleid' }]} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-14">
          <h1 className="text-4xl md:text-5xl font-bold">Privacybeleid</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-headings:text-agri-green">
          <p>
            {siteConfig.name}, gevestigd aan {siteConfig.address.street}, {siteConfig.address.postalCode}{' '}
            {siteConfig.address.city}, is verantwoordelijk voor de verwerking van persoonsgegevens zoals
            weergegeven in dit privacybeleid.
          </p>

          <h2>Contactgegevens</h2>
          <p>
            {siteConfig.name}<br />
            {siteConfig.address.street}<br />
            {siteConfig.address.postalCode} {siteConfig.address.city}<br />
            E-mail: {siteConfig.contact.email}<br />
            KvK-nummer: {siteConfig.legal.kvk || '[in te vullen]'}<br />
            BTW-nummer: {siteConfig.legal.btw || '[in te vullen]'}
          </p>

          <h2>Welke gegevens verwerken wij</h2>
          <p>
            Wij verwerken persoonsgegevens die u zelf aan ons doorgeeft wanneer u telefonisch,
            per e-mail of in persoon contact met ons opneemt, bijvoorbeeld uw naam, telefoonnummer,
            e-mailadres en de inhoud van uw vraag of aanvraag.
          </p>

          <h2>Waarom wij gegevens verwerken</h2>
          <ul>
            <li>Om u te kunnen bereiken voor het uitvoeren van onze dienstverlening (reparatie, onderhoud, verkoop);</li>
            <li>Om te voldoen aan wettelijke verplichtingen, zoals de administratie- en bewaarplicht;</li>
          </ul>

          <h2>Bewaartermijn</h2>
          <p>
            Wij bewaren uw gegevens niet langer dan noodzakelijk is, en in elk geval niet langer
            dan wettelijk verplicht (bijvoorbeeld de fiscale bewaarplicht van 7 jaar voor administratieve gegevens).
          </p>

          <h2>Cookies</h2>
          <p>
            Deze website gebruikt functionele cookies die nodig zijn om de site goed te laten werken.
            Gebruiken we statistieken, dan vragen we daar eerst toestemming voor via een melding
            onderaan de pagina. Zonder uw toestemming plaatsen we geen analytische cookies.
          </p>

          <h2>Foto's van derden</h2>
          <p>
            Sommige sfeerfoto's worden geladen van Unsplash. Uw browser maakt daarvoor verbinding met hun server,
            die daarbij onder meer uw IP-adres ontvangt.
          </p>

          <h2>Delen met derden</h2>
          <p>
            Wij verkopen uw gegevens niet aan derden. Gegevens worden alleen gedeeld met partijen die
            wij inschakelen voor onze dienstverlening (zoals onze hostingpartij), voor zover noodzakelijk.
          </p>

          <h2>Uw rechten</h2>
          <p>
            U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te laten verwijderen.
            Neem hiervoor contact met ons op via {siteConfig.contact.email}.
          </p>

          <h2>Wijzigingen</h2>
          <p>
            Wij kunnen dit privacybeleid van tijd tot tijd aanpassen. De meest actuele versie staat
            altijd op deze pagina.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Privacybeleid;
