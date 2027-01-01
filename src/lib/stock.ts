export interface Machine {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  hours: number;
  price: number;
  location: string;
  description: string | null;
  image_url: string | null;
  marktplaats_url: string | null;
  is_featured: boolean;
  is_available: boolean;
  is_sold: boolean;
  created_at: string;
  // Nieuwe kolommen (migratie websiteplan); kunnen nog ontbreken
  ref_number?: number | null;
  category?: string | null;
  price_on_request?: boolean | null;
  vat_note?: string | null;
  image_urls?: string[] | null;
  is_reserved?: boolean | null;
  sold_at?: string | null;
}

export const CATEGORIES = ['Tractor', 'Maaier', 'Grondverzet', 'Werktuig', 'Auto'];
const SOLD_VISIBLE_MS = 28 * 24 * 60 * 60 * 1000;

export const statusOf = (m: Machine) => (m.is_sold ? 'Verkocht' : m.is_reserved ? 'Gereserveerd' : 'Beschikbaar');

/** Verkochte machines blijven 4 weken zichtbaar en staan onderaan. */
export const visibleStock = (list: Machine[]) =>
  list
    .filter((m) => !m.is_sold || !m.sold_at || Date.now() - new Date(m.sold_at).getTime() < SOLD_VISIBLE_MS)
    .sort((a, b) => Number(a.is_sold) - Number(b.is_sold));

export const usageLabel = (m: Machine) => `${m.hours.toLocaleString('nl-NL')} ${m.category === 'Auto' ? 'km' : 'uur'}`;

export const priceLabel = (m: Machine) => {
  if (m.price_on_request || !m.price) return 'Prijs op aanvraag';
  const price = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(m.price);
  return m.vat_note ? `${price} ${m.vat_note}` : price;
};

export const refOf = (m: Machine) => (m.ref_number ? `ref. ${m.ref_number}` : `${m.brand} ${m.model} (${m.year})`);
