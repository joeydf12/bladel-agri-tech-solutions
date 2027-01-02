import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Seo from '@/components/Seo';
import ContactButtons from '@/components/ContactButtons';
import OpenStatus from '@/components/OpenStatus';
import Photo from '@/components/Photo';
import MachineCard from '@/components/MachineCard';
import { useStock } from '@/hooks/use-stock';
import { services } from '@/data/services';
import { brands } from '@/data/brands';
import { images } from '@/config/images';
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
      <section className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16">
          <div className="grid lg:grid-cols-[3fr_2fr] gap-6 lg:items-end">
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.05]">
              Tractoren, machines en auto's in Herpt.
            </h1>
            <div>
              <p className="text-lg text-white/80 mb-5">VOF van Bladel repareert, onderhoudt en verkoopt sinds 1983.</p>
              <ContactButtons />
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-white/80">
                <OpenStatus />
                <span>Ma–vr 7:30–17:00</span>
                <span>Bernsestraat 13</span>
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-3 mt-10">
            {[
              { title: 'Landbouw', text: 'Tractoren, landbouw-, tuin- en parkmachines', to: services.landbouw.path, img: images.oogst },
              { title: 'Autogarage', text: 'APK, onderhoud en reparatie', to: '/garage', img: images.werkplaats },
            ].map((d, i) => (
              <Link key={d.title} to={d.to} className="group relative block h-56 md:h-96 overflow-hidden rounded-t-2xl">
                <Photo src={d.img} alt="" eager priority={i === 0} sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 border-b-8 border-agri-red">
                  <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">{d.title}<ArrowRight className="h-7 w-7" /></h2>
                  <p className="text-white/85">{d.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <Photo src={images.spuit} alt="Tractor met veldspuit aan het werk" className="w-full h-64 lg:h-[420px] object-cover object-bottom rounded-2xl" />
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Waarmee kunnen we helpen?</h2>
            <ul className="divide-y divide-gray-200 border-y border-gray-200">
              {Object.values(services).map((sv) => (
                <li key={sv.path}>
                  <Link to={sv.path} className="group flex items-center justify-between gap-4 py-5">
                    <span>
                      <span className="block font-display text-2xl font-semibold group-hover:text-agri-red">{sv.title}</span>
                      <span className="block text-gray-600">{sv.intro}</span>
                    </span>
                    <ArrowRight className="h-6 w-6 shrink-0 text-agri-red" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-24 bg-steel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Nu te koop</h2>
            <Link to="/tractoren-te-koop" className="font-semibold text-agri-red underline underline-offset-4">Bekijk het hele aanbod</Link>
          </div>
          {newest.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {newest.map((m) => <MachineCard key={m.id} machine={m} />)}
            </div>
          ) : (
            <p className="text-gray-600">
              {isLoading ? 'Laden...' : error ? 'Het aanbod kon niet worden geladen.' : 'Op dit moment staan er geen machines online.'}
            </p>
          )}
        </div>
      </section>

      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="text-lg text-gray-700 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-ink">Familiebedrijf sinds 1983</h2>
            <p>Vanaf de Bernsestraat in Herpt werken we voor boeren, loonwerkers, hoveniers en automobilisten uit de regio.</p>
            <p>Bij calamiteiten zijn we 24/7 bereikbaar.</p>
            <Link to="/over-ons" className="inline-block font-semibold text-agri-red underline underline-offset-4">Over ons</Link>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Onze merken</h2>
            <p className="font-display text-4xl md:text-5xl font-bold leading-tight flex flex-wrap gap-x-6">
              {brands.filter((b) => b.featured).map((b) => <span key={b.name}>{b.name}</span>)}
            </p>
            <p className="mt-4 text-gray-600 text-lg flex flex-wrap gap-x-4 gap-y-1">
              {brands.filter((b) => !b.featured).map((b) => <span key={b.name}>{b.name}</span>)}
            </p>
            <Link to="/merken" className="inline-block mt-5 font-semibold text-agri-red underline underline-offset-4">Alle merken</Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-agri-red text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Staat uw machine stil?</h2>
            <p className="text-lg text-white/90">Neem contact op, dan kijken we wanneer we kunnen helpen.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="bg-white text-agri-red px-8 py-3 rounded-lg font-semibold text-lg text-center">Naar contact</Link>
            {siteConfig.contact.emergencyPhone && (
              <a href={getPhoneHref(siteConfig.contact.emergencyPhone)} className="border-2 border-white px-8 py-3 rounded-lg font-semibold text-lg text-center">Spoednummer</a>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
