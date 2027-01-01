import { useMemo, useState } from 'react';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Phone, Mail, MapPin, Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { siteConfig, getPhoneHref } from '@/config/site';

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

const Webshop = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<Product | null>(null);

  const { data: products, isLoading } = useQuery({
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
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-agri-green to-agri-red text-white pb-10 md:pb-16">
          <Breadcrumbs items={[{ label: 'Webshop' }]} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-14 text-center">
            <h1 className="text-3xl md:text-6xl font-bold mb-6">Webshop</h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Ons volledige assortiment, met alle informatie die u nodig heeft. Interesse?
              Bel, mail of kom langs — dan regelen we het samen.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="bg-white rounded-xl shadow p-4 md:p-6 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Zoek een product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory('all')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${category === 'all' ? 'bg-agri-green text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                Alles
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${category === c ? 'bg-agri-green text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-agri-green"></div>
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((product) => (
                <Card
                  key={product.id}
                  onClick={() => setSelected(product)}
                  className="cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white border-2 border-gray-200 hover:border-agri-red"
                >
                  <CardHeader className="p-0">
                    <div className="relative">
                      <img
                        src={product.image_url || '/placeholder.svg'}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-4 right-4 bg-agri-red text-white px-3 py-1 rounded-full font-bold">
                        {product.price_on_request || product.price === null
                          ? 'Op aanvraag'
                          : formatPrice(product.price)}
                      </div>
                      {product.is_featured && (
                        <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                          Uitgelicht
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <span className="inline-block text-xs font-semibold text-agri-green bg-agri-cream px-2 py-1 rounded-full mb-2">
                      {product.category}
                    </span>
                    <CardTitle className="text-xl font-bold text-agri-green mb-3">{product.name}</CardTitle>
                    {product.description && (
                      <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">{product.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 mb-4">
                {products && products.length === 0
                  ? 'Het assortiment wordt binnenkort aangevuld.'
                  : 'Geen producten gevonden voor deze zoekopdracht.'}
              </p>
            </div>
          )}
        </div>

        {/* Contact strip */}
        <div className="bg-white py-16 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-agri-green mb-6">Interesse in een product?</h2>
            <p className="text-lg text-gray-700 mb-8">
              Onze webshop is een overzicht van wat we aanbieden — bestellen doet u telefonisch,
              per e-mail of gewoon door langs te komen. Zo weet u precies wat u krijgt.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {siteConfig.contact.phone ? (
                <a href={getPhoneHref(siteConfig.contact.phone)}>
                  <Button size="lg" className="bg-agri-red hover:bg-agri-red/90 text-white font-semibold">
                    <Phone className="h-4 w-4 mr-2" /> Bel ons
                  </Button>
                </a>
              ) : (
                <Button size="lg" disabled className="bg-agri-red/50 text-white font-semibold">
                  Telefoonnummer volgt
                </Button>
              )}
              <a href={`mailto:${siteConfig.contact.email}`}>
                <Button size="lg" variant="outline" className="border-agri-red text-agri-red hover:bg-agri-red hover:text-white">
                  <Mail className="h-4 w-4 mr-2" /> Mail ons
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Detail dialoog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-agri-green">{selected.name}</DialogTitle>
              </DialogHeader>
              <img
                src={selected.image_url || '/placeholder.svg'}
                alt={selected.name}
                className="w-full h-56 object-cover rounded-lg mb-4"
              />
              <span className="inline-block w-fit text-xs font-semibold text-agri-green bg-agri-cream px-2 py-1 rounded-full mb-3">
                {selected.category}
              </span>
              <p className="text-2xl font-bold text-agri-red mb-3">
                {selected.price_on_request || selected.price === null
                  ? 'Prijs op aanvraag'
                  : formatPrice(selected.price)}
              </p>
              {selected.description && <p className="text-gray-700 mb-6">{selected.description}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {siteConfig.contact.phone && (
                  <a href={getPhoneHref(siteConfig.contact.phone)}>
                    <Button className="w-full bg-agri-red hover:bg-agri-red/90 text-white">
                      <Phone className="h-4 w-4 mr-2" /> Bellen
                    </Button>
                  </a>
                )}
                <a href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent('Vraag over ' + selected.name)}`}>
                  <Button variant="outline" className="w-full border-agri-red text-agri-red hover:bg-agri-red hover:text-white">
                    <Mail className="h-4 w-4 mr-2" /> Mailen
                  </Button>
                </a>
                <span className="flex items-center justify-center text-sm text-gray-500 gap-1">
                  <MapPin className="h-4 w-4" /> Of kom langs
                </span>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Webshop;
