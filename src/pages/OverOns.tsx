import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Photo from '@/components/Photo';
import { images } from '@/config/images';

const branches = [
  {
    title: 'Landbouw, tuin en grondverzet',
    text: 'Reparatie en onderhoud van tractoren, landbouw-, tuin- en parkmachines en grondverzet. Ook handelen we in machines.',
    to: '/diensten',
    link: 'Alle diensten',
  },
  {
    title: 'Autogarage',
    text: "APK en onderhoud voor auto's en lichte bedrijfsauto's.",
    to: '/garage',
    link: 'Naar de autogarage',
  },
];

const OverOns = () => (
  <Layout>
    <Seo title="Over ons" description="VOF van Bladel in Herpt: sinds 1983 in tractoren, landbouwmachines en auto's." path="/over-ons" />
    <PageHero title="Over ons" intro="Familiebedrijf in Herpt sinds 1983." image={images.hooi} />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
      <div className="space-y-4 text-lg text-gray-700">
        <h2 className="text-3xl font-bold text-ink">Eén adres voor machine en auto</h2>
        <p>VOF van Bladel is een familiebedrijf aan de Bernsestraat 13 in Herpt, actief sinds 1983.</p>
        <p>Of het nu om een tractor, een zitmaaier of uw personenauto gaat: u kunt bij ons langskomen voor reparatie en onderhoud.</p>
      </div>
      <Photo src={images.werkplaats} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="w-full aspect-[4/3] object-cover rounded-2xl" />
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16 grid md:grid-cols-2 gap-8">
      {branches.map((b) => (
        <div key={b.title} className="border-t-4 border-ink pt-4">
          <h2 className="text-2xl font-bold text-ink mb-2">{b.title}</h2>
          <p className="text-gray-700 mb-3">{b.text}</p>
          <Link to={b.to} className="font-semibold text-agri-red underline underline-offset-4">{b.link}</Link>
        </div>
      ))}
    </div>
    <CtaBand title="Kom eens langs" text="Bernsestraat 13 in Herpt." />
  </Layout>
);

export default OverOns;
