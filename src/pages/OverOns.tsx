import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { images } from '@/config/images';
import ContactButtons from '@/components/ContactButtons';

const OverOns = () => (
  <Layout>
    <Seo title="Over ons" description="VOF van Bladel in Herpt: sinds 1983 in tractoren, landbouwmachines en auto's." path="/over-ons" />
    <PageHero title="Over ons" intro="Familiebedrijf in Herpt sinds 1983." image={images.hooi} />
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 text-lg text-gray-700">
      <p>VOF van Bladel is een familiebedrijf aan de Bernsestraat 13 in Herpt, actief sinds 1983.</p>
      <p>We repareren tractoren, landbouw-, tuin- en parkmachines en grondverzet, doen auto-onderhoud en APK, en handelen in machines en auto's.</p>
      <img src="/images/homefoto.jpg" alt="VOF van Bladel" className="w-full h-80 object-cover rounded-xl" />
      <ContactButtons />
    </div>
  </Layout>
);

export default OverOns;
