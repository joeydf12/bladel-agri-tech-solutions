import { Link } from 'react-router-dom';
import Photo from '@/components/Photo';
import { Machine, priceLabel, statusOf, usageLabel } from '@/lib/stock';

const colors = { Beschikbaar: 'bg-green-700', Gereserveerd: 'bg-yellow-700', Verkocht: 'bg-gray-700' };

const MachineCard = ({ machine: m, priority }: { machine: Machine; priority?: boolean }) => (
  <Link to={`/machines/${m.id}`} className="block bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-ink transition-colors">
    <div className="relative">
      <Photo src={m.image_url} priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" alt={`${m.brand} ${m.model}, bouwjaar ${m.year}`} className={`w-full aspect-[4/3] object-cover ${m.is_sold ? 'grayscale' : ''}`} />
      <span className={`absolute top-3 left-3 text-white text-sm font-bold px-3 py-1 rounded-full ${colors[statusOf(m)]}`}>{statusOf(m)}</span>
    </div>
    <div className="p-5">
      <h3 className="text-2xl font-bold text-ink">{m.title}</h3>
      <p className="text-gray-600 text-sm mt-1">
        {m.brand} {m.model} · {m.year} · {usageLabel(m)}{m.ref_number ? ` · ref. ${m.ref_number}` : ''}
      </p>
      <p className="text-agri-red font-bold text-lg mt-2">{priceLabel(m)}</p>
    </div>
  </Link>
);

export default MachineCard;
