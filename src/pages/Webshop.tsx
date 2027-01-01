import { useMemo, useState } from 'react';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { images } from '@/config/images';
import Photo from '@/components/Photo';
import ContactButtons from '@/components/ContactButtons';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface Product {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number | null;
  price_on_request: boolean;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);

const priceText = (p: Product) => (p.price_on_request || p.price === null ? 'Prijs op aanvraag' : formatPrice(p.price));

const Webshop = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<Product | null>(null);

  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_available', true)
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Product[];
    },
  });

  const categories = useMemo(() => {
    const set = new Set((products ?? []).map((p) => p.category));
    return Array.from(set).sort();
  }, [products]);

  const filtered = useMemo(() => {
    let result = products ?? [];
    if (category !== 'all') result = result.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [products, category, search]);

  return (
    <Layout>
      <Seo
        title="Webshop"
        description="Bekijk het assortiment van VOF van Bladel: onderdelen, accessoires en machines. Interesse? Bel, mail of kom langs."
        path="/webshop"
      />
      <div className="min-h-screen">
        <PageHero title="Webshop" intro="Interesse in een product? Mail of kom langs." image={images.spuit} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input type="search" aria-label="Zoek een product" placeholder="Zoek een product" value={search}
                onChange={(e) => setSearch(e.target.value)} className="pl-9 h-12 text-base" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Categorie">
              {['all', ...categories].map((c) => (
                <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
                  className={`shrink-0 px-5 h-12 rounded-full font-semibold border ${category === c ? 'bg-ink border-ink text-white' : 'bg-white border-gray-300 text-ink'}`}>
                  {c === 'all' ? 'Alles' : c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            {isLoading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Producten laden">
                {[0, 1, 2].map((i) => <div key={i} className="h-72 rounded-2xl bg-steel animate-pulse" />)}
              </div>
            ) : error ? (
              <p className="py-12 text-lg">De producten konden niet worden geladen. Controleer uw internet en laad de pagina opnieuw.</p>
            ) : filtered.length > 0 ? (
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <li key={product.id}>
                    <button onClick={() => setSelected(product)} className="h-full w-full text-left rounded-2xl overflow-hidden border border-gray-200 bg-white hover:border-ink flex flex-col">
                      <Photo src={product.image_url} alt="" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="w-full aspect-[4/3] object-cover" />
                      <span className="block p-5">
                        <span className="block text-sm text-gray-600">{product.category}{product.is_featured ? ', uitgelicht' : ''}</span>
                        <span className="block font-display text-2xl font-bold">{product.name}</span>
                        <span className="block text-lg font-bold text-agri-red">{priceText(product)}</span>
                        {product.description && <span className="block text-gray-700 mt-1 line-clamp-2">{product.description}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-12 text-lg text-gray-600">
                {products && products.length === 0 ? 'Het assortiment wordt binnenkort aangevuld.' : 'Geen producten gevonden voor deze zoekopdracht.'}
              </p>
            )}
          </div>
        </div>

        <section className="bg-steel py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-3">Bestellen</h2>
            <p className="text-lg text-gray-700 mb-6">Online afrekenen kan niet. Mail ons of kom langs, dan leggen we het voor u klaar.</p>
            <ContactButtons message="Hallo, ik wil graag iets bestellen: " />
          </div>
        </section>
      </div>

      {/* Detail dialoog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">{selected.name}</DialogTitle>
              </DialogHeader>
              <Photo src={selected.image_url} alt={selected.name} sizes="512px" className="w-full aspect-[4/3] object-cover rounded-xl" />
              <p className="text-sm text-gray-600">{selected.category}</p>
              <p className="text-2xl font-bold text-agri-red">{priceText(selected)}</p>
              {selected.description && <p className="text-gray-700">{selected.description}</p>}
              <ContactButtons message={`Hallo, ik heb interesse in: ${selected.name}.`} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Webshop;
