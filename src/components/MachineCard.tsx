import { Link } from 'react-router-dom';
import { Machine, priceLabel, statusOf, usageLabel } from '@/lib/stock';

const colors = { Beschikbaar: 'bg-green-700', Gereserveerd: 'bg-yellow-600', Verkocht: 'bg-gray-700' };

const MachineCard = ({ machine: m }: { machine: Machine }) => (
  <Link to={`/machines/${m.id}`} className="block bg-white rounded-xl overflow-hidden border-2 border-gray-200 hover:border-agri-red hover:shadow-xl transition-all">
    <div className="relative">
      <img src={m.image_url || '/placeholder.svg'} alt={`${m.brand} ${m.model}, bouwjaar ${m.year}`} loading="lazy" className={`w-full h-48 object-cover ${m.is_sold ? 'grayscale' : ''}`} />
      <span className={`absolute top-3 left-3 text-white text-sm font-bold px-3 py-1 rounded-full ${colors[statusOf(m)]}`}>{statusOf(m)}</span>
    </div>
    <div className="p-5">
      <h3 className="text-xl font-bold text-agri-green">{m.title}</h3>
      <p className="text-gray-600 text-sm mt-1">
        {m.brand} {m.model} · {m.year} · {usageLabel(m)}{m.ref_number ? ` · ref. ${m.ref_number}` : ''}
      </p>
      <p className="text-agri-red font-bold text-lg mt-2">{priceLabel(m)}</p>
    </div>
  </Link>
);

export default MachineCard;
