
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Layout from '../components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { siteConfig, getPhoneHref } from '@/config/site';

const Contact = () => {
  return (
    <Layout>
      <Seo
        title="Contact"
        description="Neem contact op met VOF van Bladel in Herpt voor reparatie, onderhoud, APK-keuringen of vragen over tractoren en landbouwmachines."
        path="/contact"
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-agri-green to-agri-brown text-white py-16">
        <Breadcrumbs items={[{ label: 'Contact' }]} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Contact
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Bel, mail of kom langs — we helpen u graag persoonlijk verder.
            </p>
          </div>
        </div>
      </section>

      {/* Direct contact options */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <a
              href={siteConfig.contact.phone ? getPhoneHref(siteConfig.contact.phone) : undefined}
              className={`block text-center bg-agri-cream rounded-xl p-8 transition-shadow ${siteConfig.contact.phone ? 'hover:shadow-xl' : 'opacity-70 cursor-not-allowed'}`}
            >
              <Phone className="h-10 w-10 text-agri-red mx-auto mb-4" />
              <h2 className="text-xl font-bold text-agri-green mb-2">Bel ons</h2>
              <p className="text-gray-600">
                {siteConfig.contact.phone || siteConfig.contact.phoneDisplay}
              </p>
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="block text-center bg-agri-cream rounded-xl p-8 hover:shadow-xl transition-shadow"
            >
              <Mail className="h-10 w-10 text-agri-red mx-auto mb-4" />
              <h2 className="text-xl font-bold text-agri-green mb-2">Mail ons</h2>
              <p className="text-gray-600">{siteConfig.contact.email}</p>
            </a>

            <div className="text-center bg-agri-cream rounded-xl p-8">
              <MapPin className="h-10 w-10 text-agri-red mx-auto mb-4" />
              <h2 className="text-xl font-bold text-agri-green mb-2">Kom langs</h2>
              <p className="text-gray-600">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-agri-green mb-8">
                Contactgegevens
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-agri-red mt-1" />
                  <div>
                    <h3 className="font-semibold text-agri-green">Adres</h3>
                    <p className="text-gray-600">
                      {siteConfig.address.street}<br />
                      {siteConfig.address.postalCode} {siteConfig.address.city}<br />
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-agri-red mt-1" />
                  <div>
                    <h3 className="font-semibold text-agri-green">Telefoon</h3>
                    <p className="text-gray-600">
                      Algemeen: {siteConfig.contact.phone || siteConfig.contact.phoneDisplay}<br />
                      Spoed (24/7): {siteConfig.contact.emergencyPhone || siteConfig.contact.emergencyPhoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-agri-red mt-1" />
                  <div>
                    <h3 className="font-semibold text-agri-green">Email</h3>
                    <p className="text-gray-600">
                      {siteConfig.contact.email}<br />
                      {siteConfig.contact.serviceEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-agri-red mt-1" />
                  <div>
                    <h3 className="font-semibold text-agri-green">Openingstijden</h3>
                    <div className="text-gray-600">
                      <p>Maandag - Vrijdag: {siteConfig.hours.weekdays}</p>
                      <p>Zaterdag: {siteConfig.hours.saturday}</p>
                      <p>Zondag: {siteConfig.hours.sunday}</p>
                      <p className="text-agri-red font-medium mt-2">Spoed: {siteConfig.hours.emergency}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Info */}
              <div className="mt-8 p-6 bg-agri-cream rounded-lg">
                <h3 className="font-semibold text-agri-green mb-3">Bedrijfsgegevens</h3>
                <div className="text-gray-600 space-y-1">
                  <p>{siteConfig.name}</p>
                  <p>KvK: {siteConfig.legal.kvk || 'volgt'}</p>
                  <p>BTW: {siteConfig.legal.btw || 'volgt'}</p>
                  <p>Sinds {siteConfig.since} gevestigd in {siteConfig.address.city}</p>
                </div>
              </div>
            </div>

            {/* Location image */}
            <div>
              <h2 className="text-3xl font-bold text-agri-green mb-8">
                Onze locatie
              </h2>
              <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-100">
                <img
                  src="/placeholder.svg"
                  alt="Foto volgt"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 object-cover rounded-lg bg-gray-100"
                />
                <p className="text-center text-gray-600 mt-4">
                  Onze werkplaats aan de {siteConfig.address.street} in {siteConfig.address.city}
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow mt-6">
                <h4 className="font-semibold text-agri-green mb-2">Routebeschrijving</h4>
                <p className="text-gray-600">
                  Vanaf de A2: afslag richting {siteConfig.address.city}, volg de borden naar {siteConfig.address.street}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-agri-red text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Spoedgeval?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Bij calamiteiten en spoedgevallen zijn wij 24 uur per dag, 7 dagen per week bereikbaar.
            Bel direct voor snelle hulp.
          </p>
          {siteConfig.contact.emergencyPhone ? (
            <a
              href={getPhoneHref(siteConfig.contact.emergencyPhone)}
              className="bg-white text-agri-red hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <Phone className="h-5 w-5" />
              <span>24/7 Spoednummer</span>
            </a>
          ) : (
            <span className="bg-white/70 text-agri-red px-8 py-3 rounded-lg font-semibold inline-flex items-center space-x-2 cursor-not-allowed">
              <Phone className="h-5 w-5" />
              <span>Spoednummer volgt</span>
            </span>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
