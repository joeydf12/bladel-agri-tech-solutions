
import { Award, CheckCircle, Truck, Users } from 'lucide-react';
import Layout from '../components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { brands } from '@/data/brands';

const Merken = () => {
  const majorBrands = brands.filter((b) => b.featured);
  const allBrands = brands;

  const services = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Officieel Dealer",
      description: "Erkend dealer met directe toegang tot originele onderdelen en fabrieksgarantie"
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Gecertificeerde Service",
      description: "Onze monteurs zijn gecertificeerd voor alle merken die wij vertegenwoordigen"
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Snelle Levering",
      description: "Directe toegang tot onderdelen zorgt voor snelle levering en reparaties"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Persoonlijk Contact",
      description: "Directe lijn met fabrikanten voor technische ondersteuning en advies"
    }
  ];

  return (
    <Layout>
      <Seo
        title="Merken"
        description="VOF van Bladel is erkend dealer van McCormick, Zetor, Claas, Amazone en meer merken landbouwmachines en tractoren."
        path="/merken"
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-agri-green to-agri-brown text-white pb-10 md:pb-16">
        <Breadcrumbs items={[{ label: 'Merken' }]} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-14">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Onze Merken
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Erkend dealer van topmerken in de landbouwsector. 
              Officiële service, originele onderdelen en fabrieksgarantie.
            </p>
          </div>
        </div>
      </section>

      {/* Major Brands Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-agri-green mb-4">
              Hoofdmerken
            </h2>
            <p className="text-lg text-gray-600">
              Onze belangrijkste partnerships met toonaangevende fabrikanten
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {majorBrands.map((brand, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-agri-green mb-2">
                      {brand.name}
                    </h3>
                    <span className="inline-block bg-agri-red text-white px-3 py-1 rounded-full text-sm font-medium">
                      {brand.category}
                    </span>
                  </div>
                  <Award className="h-8 w-8 text-agri-red" />
                </div>
                <p className="text-gray-600 mb-6">
                  {brand.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {brand.specialties.map((specialty, idx) => (
                    <span 
                      key={idx} 
                      className="bg-white border border-agri-green text-agri-green px-3 py-1 rounded-full text-sm"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Brands Grid */}
      <section className="py-16 bg-agri-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-agri-green mb-4">
              Alle Merken
            </h2>
            <p className="text-lg text-gray-600">
              Volledige overzicht van alle merken waar wij officieel dealer van zijn
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {allBrands.map((brand, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow text-center hover:shadow-md transition-shadow duration-200">
                <h3 className="font-bold text-agri-green text-lg mb-2">
                  {brand.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {brand.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-agri-green mb-4">
              Waarom Erkend Dealer?
            </h2>
            <p className="text-lg text-gray-600">
              De voordelen van samenwerken met een officieel erkende dealer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-6 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                <div className="text-agri-red mb-4 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-agri-green mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/placeholder.svg"
                alt="Foto volgt"
                loading="lazy"
                decoding="async"
                className="w-full h-64 lg:h-80 object-cover rounded-lg shadow-lg bg-gray-100"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-agri-green mb-6">
                Kwaliteit en Betrouwbaarheid
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Als erkend dealer hebben we directe toegang tot technische ondersteuning, 
                originele onderdelen en de nieuwste software-updates van alle fabrikanten.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Dit betekent voor u snellere service, betrouwbare reparaties en de zekerheid 
                van fabrieksgarantie op alle werkzaamheden.
              </p>
              <div className="bg-agri-green text-white p-4 rounded-lg">
                <p className="font-semibold">
                  "Al meer dan 40 jaar vertrouwen fabrikanten op onze expertise en service."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-agri-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Interesse in één van onze merken?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Neem contact met ons op voor meer informatie over onze merken, 
            nieuwe machines of service voor uw bestaande machines.
          </p>
          <a 
            href="/contact" 
            className="bg-agri-red hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Contact Opnemen
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Merken;
