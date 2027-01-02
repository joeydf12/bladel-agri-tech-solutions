import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { images } from '@/config/images';
import { brands } from '@/data/brands';

const Merken = () => {
  const main = brands.filter((b) => b.featured);
  const others = brands.filter((b) => !b.featured);
  const groups = [...new Set(others.map((b) => b.category))];

  return (
    <Layout>
      <Seo
        title="Tractormerken: McCormick, Zetor, Claas in Herpt"
        description="McCormick, Zetor, Claas, Amazone en meer: de merken waarmee VOF van Bladel in Herpt werkt."
        path="/merken"
      />
      <PageHero title="Onze merken" intro="De merken waarmee we werken." image={images.oogst} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-x-12">
          {main.map((b) => (
            <article key={b.name} className="border-t-4 border-ink py-6">
              <h2 className="text-4xl md:text-5xl font-bold">{b.name}</h2>
              <p className="text-agri-red font-semibold">{b.category}</p>
              <p className="text-lg text-gray-700 mt-2">{b.description}</p>
            </article>
          ))}
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mt-12 mb-6">Ook van deze merken</h2>
        <dl className="divide-y divide-gray-200 border-y border-gray-200">
          {groups.map((group) => (
            <div key={group} className="grid sm:grid-cols-[14rem_1fr] gap-1 py-4">
              <dt className="text-gray-600">{group}</dt>
              <dd className="font-display text-2xl font-semibold">
                {others.filter((b) => b.category === group).map((b) => b.name).join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <CtaBand title="Uw merk er niet bij?" text="Vraag het even. We kijken of we u kunnen helpen." />
    </Layout>
  );
};

export default Merken;
