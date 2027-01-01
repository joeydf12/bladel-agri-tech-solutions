import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactButtons from '@/components/ContactButtons';

const OverOns = () => (
  <Layout>
    <Seo title="Over ons" description="VOF van Bladel in Herpt: sinds 1983 in tractoren, landbouwmachines en auto's." path="/over-ons" />
    <section className="bg-gradient-to-r from-agri-green to-agri-brown text-white pb-12">
      <Breadcrumbs items={[{ label: 'Over ons' }]} />
      <h1 className="max-w-4xl mx-auto px-4 pt-10 text-4xl md:text-5xl font-bold">Over ons</h1>
    </section>
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 text-lg text-gray-700">
      <p>VOF van Bladel is een familiebedrijf aan de Bernsestraat 13 in Herpt, actief sinds 1983.</p>
      <p>We repareren tractoren, landbouw-, tuin- en parkmachines en grondverzet, doen auto-onderhoud en APK, en handelen in machines en auto's.</p>
      <img src="/images/homefoto.jpg" alt="Tractor in het veld" className="w-full h-80 object-cover rounded-xl" />
      <ContactButtons />
    </div>
  </Layout>
);

export default OverOns;
