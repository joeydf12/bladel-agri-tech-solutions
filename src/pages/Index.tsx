import { Phone, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Seo from '@/components/Seo';
import ContactButtons from '@/components/ContactButtons';
import OpenStatus from '@/components/OpenStatus';
import MachineCard from '@/components/MachineCard';
import { useStock } from '@/hooks/use-stock';
import { services } from '@/data/services';
import { brands } from '@/data/brands';
import { siteConfig, getPhoneHref } from '@/config/site';

const Index = () => {
  const { data: stock, isLoading, error } = useStock();
  const newest = (stock ?? []).filter((m) => !m.is_sold && m.category !== 'Auto').slice(0, 6);

  return (
    <Layout>
      <Seo
        title="Tractoren, landbouwmachines & APK-keuringen"
        description="VOF van Bladel - Sinds 1983 specialist in reparatie en onderhoud van tractoren, landbouwmachines en tuinmachines. Erkend dealer, APK-keuringen, Herpt."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-agri-green via-agri-brown to-agri-green min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0">
          <img
            src="/images/homefoto.jpg"
            alt="Tractor in het veld"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-agri-green/80 via-agri-brown/60 to-agri-green/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Reparatie van tractoren, landbouw- en tuinmachines en auto's in Herpt
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-200">VOF van Bladel, sinds 1983.</p>
            <ContactButtons />
            <p className="mt-4"><OpenStatus /></p>
          </div>
        </div>
      </section>

      {/* Quick Contact Bar */}
      <section className="bg-agri-red text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span className="font-semibold">24/7 Spoedservice beschikbaar</span>
            </div>
            <div className="flex flex-col md:flex-row gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Bernsestraat 13, Herpt</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Ma-Vr: 7:30-17:00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diensten */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          {[services.landbouw, services.tuin].map((service) => (
            <Link key={service.path} to={service.path} className="block rounded-xl border-2 border-gray-200 hover:border-agri-red p-6 transition-colors">
              <h2 className="text-xl font-bold text-agri-green mb-2">{service.title}</h2>
              <p className="text-gray-600">{service.intro}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Nieuwste machines */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-agri-green mb-8 text-center">Nieuwste machines te koop</h2>
          {newest.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {newest.map((m) => <MachineCard key={m.id} machine={m} />)}
            </div>
          ) : (
            <p className="text-center text-gray-600">
              {isLoading ? 'Laden...' : error ? 'Het aanbod kon niet worden geladen.' : 'Op dit moment staan er geen machines online.'}
            </p>
          )}
          <div className="text-center mt-8">
            <Link to="/tractoren-te-koop" className="bg-agri-red text-white px-8 py-3 rounded-lg font-semibold">Bekijk het hele aanbod</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-agri-green mb-8">
                Familiebedrijf met traditie
              </h2>
              <div className="space-y-6 text-lg text-gray-700">
                <p>
                  VOF van Bladel is een gerenommeerd familiebedrijf dat al meer dan 40 jaar
                  actief is in de landbouwsector. Sinds 1983 staan wij bekend om onze
                  betrouwbare service en vakmanschap.
                </p>
                <p>
                  Vanaf onze vestiging aan de Bernsestraat 13 in Herpt bedienen wij
                  boeren, loonwerkers en agrarische ondernemers in de hele regio met
                  professioneel onderhoud en reparaties.
                </p>
                <p>
                  Als erkend dealer van meer dan 12 topmerken hebben wij directe toegang
                  tot originele onderdelen en fabriekskennis voor optimale service.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-10">
                <div className="text-center bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold text-agri-red mb-2">40+</div>
                  <div className="text-sm text-gray-600 font-medium">Jaar ervaring</div>
                </div>
                <div className="text-center bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold text-agri-red mb-2">12+</div>
                  <div className="text-sm text-gray-600 font-medium">Erkende merken</div>
                </div>
                <div className="text-center bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold text-agri-red mb-2">24/7</div>
                  <div className="text-sm text-gray-600 font-medium">Service</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/homefoto.jpg"
                alt="Werkplaats VOF van Bladel"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute -bottom-6 right-0 md:-right-6 bg-agri-red text-white p-6 rounded-xl shadow-xl">
                <div className="text-2xl font-bold">Sinds 1983</div>
                <div className="text-sm">Betrouwbare partner</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-agri-green mb-6">
              Erkend Dealer van Topmerken
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Wij zijn officieel erkend dealer van de beste merken in de landbouwsector.
              Dit betekent originele onderdelen, fabrieksgarantie en expert ondersteuning.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold text-agri-green text-center mb-8">Hoofdmerken</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {brands.filter(brand => brand.featured).map((brand, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center transform hover:-translate-y-2">
                  <h4 className="text-xl font-bold text-agri-green">{brand.name}</h4>
                  <div className="w-12 h-1 bg-agri-red mx-auto mt-3"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-agri-green text-center mb-6">Overige merken</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {brands.filter(brand => !brand.featured).map((brand, index) => (
                <div key={index} className="bg-white border-2 border-gray-200 p-4 rounded-lg text-center hover:border-agri-red transition-colors duration-300">
                  <span className="text-agri-green font-medium text-sm">{brand.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/merken"
              className="bg-agri-red hover:bg-red-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Alle Merken & Specialisaties
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-agri-green to-agri-brown text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">
            Hulp nodig met uw machines?
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Of het nu gaat om preventief onderhoud, spoedige reparaties of APK-keuringen -
            ons ervaren team staat voor u klaar. Bij calamiteiten zijn wij 24/7 bereikbaar.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="bg-agri-red hover:bg-red-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Direct Contact
            </Link>
            {siteConfig.contact.emergencyPhone ? (
              <a
                href={getPhoneHref(siteConfig.contact.emergencyPhone)}
                className="border-2 border-white hover:bg-white hover:text-agri-green text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                24/7 Spoednummer
              </a>
            ) : (
              <span className="border-2 border-white/50 text-white/70 px-10 py-4 rounded-lg font-semibold text-lg cursor-not-allowed">
                Spoednummer volgt
              </span>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
