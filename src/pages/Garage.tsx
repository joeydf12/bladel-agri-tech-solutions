import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import ContactButtons from '@/components/ContactButtons';
import OpenStatus from '@/components/OpenStatus';
import ContactForm from '@/components/ContactForm';
import MachineCard from '@/components/MachineCard';
import { useStock } from '@/hooks/use-stock';

const tiles = [
  { title: 'APK-keuring', text: "Voor personenauto's en lichte bedrijfsauto's.", to: '/auto-apk' },
  { title: 'Onderhoud en reparatie', text: 'Kom langs in Herpt of stuur een aanvraag.', to: '/auto-apk' },
  { title: "Auto's te koop", text: 'Bekijk wat er nu staat.', to: '/garage/autos' },
];

const Garage = () => {
  const { data, isLoading, error } = useStock();
  const cars = (data ?? []).filter((m) => m.category === 'Auto' && !m.is_sold).slice(0, 3);

  return (
    <Layout>
      <Seo title="Autogarage: APK en onderhoud in Herpt" description="APK, onderhoud en reparatie van auto's bij VOF van Bladel in Herpt." path="/garage" />
      <section className="bg-gradient-to-br from-slate-900 to-slate-700 text-white py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold max-w-3xl mb-4">APK, onderhoud en reparatie van uw auto in Herpt</h1>
          <p className="text-lg text-gray-200 mb-6">Autogarage VOF van Bladel.</p>
          <ContactButtons message="Hallo, ik wil een afspraak maken voor mijn auto." />
          <p className="mt-4"><OpenStatus /></p>
        </div>
      </section>
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-4">
        {tiles.map((t) => (
          <Link key={t.title} to={t.to} className="rounded-xl border-2 border-gray-200 hover:border-agri-red p-6">
            <h2 className="text-xl font-bold text-agri-green mb-2">{t.title}</h2>
            <p className="text-gray-600">{t.text}</p>
          </Link>
        ))}
      </section>
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-agri-green mb-6">Auto's te koop</h2>
          {cars.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">{cars.map((m) => <MachineCard key={m.id} machine={m} />)}</div>
          ) : (
            <p className="text-gray-600">{isLoading ? 'Laden...' : error ? 'Het aanbod kon niet worden geladen.' : "Op dit moment staan er geen auto's online."}</p>
          )}
        </div>
      </section>
      <section className="py-12 max-w-xl mx-auto px-4"><ContactForm /></section>
    </Layout>
  );
};

export default Garage;
