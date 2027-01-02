import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { images } from '@/config/images';
import ContactButtons from '@/components/ContactButtons';
import ContactForm from '@/components/ContactForm';
import { services, ServiceKey } from '@/data/services';
import Photo from '@/components/Photo';
import Faq from '@/components/Faq';
import { faq } from '@/data/faq';

const ServicePage = ({ service }: { service: ServiceKey }) => {
  const s = services[service];
  const image = service === 'auto' ? images.werkplaats : service === 'tuin' ? images.hooi : images.spuit;
  return (
    <Layout>
      <Seo title={s.seoTitle} description={s.intro} path={s.path} />
      <PageHero title={s.title} intro={s.intro} image={image}>
        <ContactButtons message={`Hallo, ik heb een vraag over: ${s.title.toLowerCase()}.`} />
      </PageHero>
      <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-ink mb-4">Wat we doen</h2>
          <ul className="space-y-2 text-lg text-gray-700">
            {s.items.map((i) => <li key={i} className="border-l-4 border-agri-red pl-3">{i}</li>)}
          </ul>
          <Photo src={image} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="mt-8 w-full aspect-[4/3] object-cover rounded-2xl" />
          <h2 className="text-xl font-bold text-ink mt-8 mb-2">Ook bij ons</h2>
          <ul className="space-y-1">
            {Object.values(services).filter((o) => o.path !== s.path).map((o) => (
              <li key={o.path}><Link to={o.path} className="inline-block py-1 underline underline-offset-4">{o.title}</Link></li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
      <Faq items={faq[service]} />
    </Layout>
  );
};

export default ServicePage;
