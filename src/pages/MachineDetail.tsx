import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/config/site';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactButtons from '@/components/ContactButtons';
import MachineCard from '@/components/MachineCard';
import Photo from '@/components/Photo';
import { useStock } from '@/hooks/use-stock';
import { priceLabel, refOf, statusOf, usageLabel } from '@/lib/stock';

const arrow = 'absolute top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 text-ink flex items-center justify-center';

const MachineDetail = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useStock();
  const [photo, setPhoto] = useState(0);
  const [shared, setShared] = useState(false);
  const touchX = useRef<number | null>(null);
  const m = data?.find((x) => x.id === id);

  // Via 'Ook interessant' naar een andere machine: weer bij de eerste foto beginnen
  useEffect(() => {
    setPhoto(0);
    setShared(false);
  }, [id]);

  if (!m) {
    return (
      <Layout>
        {!isLoading && !error && (
          <Helmet><title>Niet meer te koop | {siteConfig.name}</title><meta name="robots" content="noindex" /></Helmet>
        )}
        <div className="py-24 px-4 text-center" role="status">
          {isLoading ? (
            <p className="text-xl">Laden...</p>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-3">{error ? 'De machine kon niet worden geladen' : 'Deze machine is niet meer te koop'}</h1>
              <p className="text-lg text-gray-700 mb-6">
                {error ? 'Controleer uw internet en laad de pagina opnieuw.' : 'Misschien staat er iets vergelijkbaars in ons aanbod.'}
              </p>
              <Link to="/tractoren-te-koop" className="text-agri-red font-semibold underline">Bekijk het aanbod</Link>
            </>
          )}
        </div>
      </Layout>
    );
  }

  const car = m.category === 'Auto';
  const photos = [m.image_url, ...(m.image_urls ?? [])].filter(Boolean) as string[];
  const index = photo < photos.length ? photo : 0;
  const step = (d: number) => setPhoto((index + d + photos.length) % photos.length);
  const related = data!
    .filter((x) => x.id !== m.id && !x.is_sold && (x.category === 'Auto') === car && (x.brand === m.brand || x.category === m.category))
    .slice(0, 3);
  const name = `${m.brand} ${m.model} ${m.year}`;

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: m.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
      }
    } catch {
      // delen afgebroken door de gebruiker
    }
  };

  const facts = [
    ['Status', statusOf(m)],
    ['Referentie', m.ref_number ? String(m.ref_number) : null],
    ['Merk en type', `${m.brand} ${m.model}`],
    ['Bouwjaar', String(m.year)],
    [car ? 'Kilometerstand' : 'Draaiuren', usageLabel(m)],
    ['Locatie', m.location],
  ].filter(([, v]) => v) as [string, string][];

  // Voor Google: product met prijs en beschikbaarheid
  const structured = {
    '@context': 'https://schema.org',
    '@type': car ? 'Car' : 'Product',
    name: m.title,
    brand: { '@type': 'Brand', name: m.brand },
    model: m.model,
    image: photos.length ? photos.map((p) => new URL(p, siteConfig.url).href) : undefined,
    description: m.description || undefined,
    offers:
      m.price_on_request || !m.price
        ? undefined
        : {
            '@type': 'Offer',
            price: m.price,
            priceCurrency: 'EUR',
            availability: `https://schema.org/${m.is_sold ? 'SoldOut' : 'InStock'}`,
          },
  };

  return (
    <Layout>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(structured).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <Seo title={`${name} te koop in Herpt`} description={`${name}, ${usageLabel(m)}. ${priceLabel(m)}. Bij VOF van Bladel in Herpt.`} path={`/machines/${m.id}`} />
      <div className="bg-ink text-white">
        <Breadcrumbs items={[{ label: car ? "Auto's te koop" : 'Machines te koop', href: car ? '/garage/autos' : '/tractoren-te-koop' }, { label: m.title }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 grid lg:grid-cols-[3fr_2fr] gap-8 lg:gap-12">
        <div>
          <div
            className="relative"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const moved = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
              if (photos.length > 1 && Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <Photo src={photos[index]} alt={name} eager sizes="(min-width: 1024px) 60vw, 100vw" className="w-full aspect-[4/3] object-cover rounded-2xl" />
            {photos.length > 1 && (
              <>
                <button onClick={() => step(-1)} aria-label="Vorige foto" className={`${arrow} left-3`}><ChevronLeft /></button>
                <button onClick={() => step(1)} aria-label="Volgende foto" className={`${arrow} right-3`}><ChevronRight /></button>
                <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 text-white text-sm px-3 py-1">{index + 1} / {photos.length}</span>
              </>
            )}
          </div>
          {photos.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {photos.map((src, i) => (
                <button key={src} onClick={() => setPhoto(i)} aria-label={`Foto ${i + 1}`} aria-current={i === index} className="shrink-0">
                  <Photo src={src} alt="" sizes="96px" className={`h-20 w-24 object-cover rounded-lg border-2 ${i === index ? 'border-agri-red' : 'border-transparent'}`} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">{m.title}</h1>
          <p className="text-3xl font-display font-bold text-agri-red my-3">{priceLabel(m)}</p>
          <dl className="divide-y divide-gray-200 border-y border-gray-200 mb-6">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2">
                <dt className="text-gray-600">{k}</dt>
                <dd className="font-semibold text-right">{v}</dd>
              </div>
            ))}
          </dl>
          {m.description && <p className="text-lg text-gray-700 mb-6 whitespace-pre-line">{m.description}</p>}
          {!m.is_sold && <ContactButtons message={`Hallo, ik heb interesse in ${refOf(m)}.`} />}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4">
            <button onClick={share} className="inline-flex items-center gap-2 py-2 font-semibold text-ink underline underline-offset-4">
              <Share2 className="h-4 w-4" /> {shared ? 'Link gekopieerd' : 'Delen'}
            </button>
            {m.marktplaats_url && /^https?:\/\//.test(m.marktplaats_url) && (
              <a href={m.marktplaats_url} target="_blank" rel="noreferrer" className="font-semibold text-agri-red underline underline-offset-4">Bekijk op Marktplaats</a>
            )}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <h2 className="text-3xl font-bold mb-4">Ook interessant</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{related.map((x) => <MachineCard key={x.id} machine={x} />)}</div>
        </div>
      )}
    </Layout>
  );
};

export default MachineDetail;
