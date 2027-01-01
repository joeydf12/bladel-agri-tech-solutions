import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactButtons from '@/components/ContactButtons';
import MachineCard from '@/components/MachineCard';
import { useStock } from '@/hooks/use-stock';
import { priceLabel, refOf, statusOf, usageLabel } from '@/lib/stock';

const MachineDetail = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useStock();
  const [photo, setPhoto] = useState(0);
  const m = data?.find((x) => x.id === id);

  if (!m) {
    return (
      <Layout>
        <div className="py-24 text-center text-gray-600">
          <p className="text-xl mb-4">
            {isLoading ? 'Laden...' : error ? 'De machine kon niet worden geladen.' : 'Deze machine is niet meer beschikbaar.'}
          </p>
          <Link to="/tractoren-te-koop" className="text-agri-red underline">Bekijk het aanbod</Link>
        </div>
      </Layout>
    );
  }

  const photos = [m.image_url, ...(m.image_urls ?? [])].filter(Boolean) as string[];
  const related = data!.filter((x) => x.id !== m.id && !x.is_sold && (x.brand === m.brand || (m.category && x.category === m.category))).slice(0, 3);
  const name = `${m.brand} ${m.model} ${m.year}`;

  return (
    <Layout>
      <Seo title={`${name} te koop in Herpt`} description={`${name}, ${usageLabel(m)}. ${priceLabel(m)}. Bij VOF van Bladel in Herpt.`} path={`/machines/${m.id}`} />
      <div className="bg-agri-green text-white">
        <Breadcrumbs items={[{ label: 'Machines te koop', href: '/tractoren-te-koop' }, { label: m.title }]} />
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-2 gap-10">
        <div>
          <img src={photos[photo] ?? photos[0] ?? '/placeholder.svg'} alt={name} className="w-full aspect-[4/3] object-cover rounded-xl" />
          {photos.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {photos.map((src, i) => (
                <button key={src} onClick={() => setPhoto(i)} aria-label={`Foto ${i + 1}`}>
                  <img src={src} alt="" className={`h-20 w-24 object-cover rounded-lg border-2 ${i === photo ? 'border-agri-red' : 'border-transparent'}`} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-agri-green">{m.title}</h1>
          <p className="text-2xl font-bold text-agri-red my-3">{priceLabel(m)}</p>
          <dl className="grid grid-cols-2 gap-y-2 mb-6 text-gray-700">
            <dt>Status</dt><dd className="font-semibold">{statusOf(m)}</dd>
            {m.ref_number && (<><dt>Referentie</dt><dd>{m.ref_number}</dd></>)}
            <dt>Merk en type</dt><dd>{m.brand} {m.model}</dd>
            <dt>Bouwjaar</dt><dd>{m.year}</dd>
            <dt>{m.category === 'Auto' ? 'Kilometerstand' : 'Draaiuren'}</dt><dd>{usageLabel(m)}</dd>
            <dt>Locatie</dt><dd>{m.location}</dd>
          </dl>
          {m.description && <p className="text-gray-700 mb-6 whitespace-pre-line">{m.description}</p>}
          {!m.is_sold && <ContactButtons message={`Hallo, ik heb interesse in ${refOf(m)}.`} />}
          {m.marktplaats_url && (
            <a href={m.marktplaats_url} target="_blank" rel="noreferrer" className="inline-block mt-4 text-agri-red underline">Bekijk op Marktplaats</a>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <h2 className="text-2xl font-bold text-agri-green mb-4">Ook interessant</h2>
          <div className="grid md:grid-cols-3 gap-6">{related.map((x) => <MachineCard key={x.id} machine={x} />)}</div>
        </div>
      )}
    </Layout>
  );
};

export default MachineDetail;
