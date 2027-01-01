import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { images } from '@/config/images';
import ContactButtons from '@/components/ContactButtons';
import ContactForm from '@/components/ContactForm';
import { services, ServiceKey } from '@/data/services';

const ServicePage = ({ service }: { service: ServiceKey }) => {
  const s = services[service];
  return (
    <Layout>
      <Seo title={s.title} description={s.intro} path={s.path} />
      <PageHero title={s.title} intro={s.intro} image={service === 'auto' ? images.werkplaats : service === 'tuin' ? images.hooi : images.spuit}>
        <ContactButtons message={`Hallo, ik heb een vraag over: ${s.title.toLowerCase()}.`} />
      </PageHero>
      <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-ink mb-4">Wat we doen</h2>
          <ul className="list-disc pl-5 space-y-2 text-lg text-gray-700">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
        <ContactForm />
      </div>
    </Layout>
  );
};

export default ServicePage;
