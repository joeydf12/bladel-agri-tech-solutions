import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactButtons from '@/components/ContactButtons';
import ContactForm from '@/components/ContactForm';
import { services, ServiceKey } from '@/data/services';

const ServicePage = ({ service }: { service: ServiceKey }) => {
  const s = services[service];
  return (
    <Layout>
      <Seo title={s.title} description={s.intro} path={s.path} />
      <section className="bg-gradient-to-r from-agri-green to-agri-brown text-white pb-12">
        <Breadcrumbs items={[{ label: s.title }]} />
        <div className="max-w-5xl mx-auto px-4 pt-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{s.title}</h1>
          <p className="text-xl max-w-3xl mb-6">{s.intro}</p>
          <ContactButtons message={`Hallo, ik heb een vraag over: ${s.title.toLowerCase()}.`} />
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-agri-green mb-4">Wat we doen</h2>
          <ul className="list-disc pl-5 space-y-2 text-lg text-gray-700">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
        <ContactForm />
      </div>
    </Layout>
  );
};

export default ServicePage;
