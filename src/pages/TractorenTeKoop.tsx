import { useMemo, useState } from 'react';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ExternalLink, Calendar, MapPin, Wrench, Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { siteConfig, getPhoneHref } from '@/config/site';

interface Tractor {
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
}

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'year-desc';

const PAGE_SIZE = 9;

const TractorenTeKoop = () => {
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [page, setPage] = useState(1);

  const { data: tractors, isLoading, error } = useQuery({
    queryKey: ['tractors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tractors')
        .select('*')
        .eq('is_available', true)
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching tractors:', error);
        throw error;
      }

      return data as Tractor[];
    }
  });

  const brandOptions = useMemo(() => {
    const set = new Set((tractors ?? []).map((t) => t.brand));
    return Array.from(set).sort();
  }, [tractors]);

  const filteredTractors = useMemo(() => {
    let result = tractors ?? [];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.brand.toLowerCase().includes(q) ||
          t.model.toLowerCase().includes(q)
      );
    }

    if (brandFilter !== 'all') {
      result = result.filter((t) => t.brand === brandFilter);
    }

    result = [...result].sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'year-desc':
          return b.year - a.year;
        default:
          return 0; // 'newest' keeps the server order (featured + created_at)
      }
    });

    return result;
  }, [tractors, search, brandFilter, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredTractors.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedTractors = filteredTractors.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const resetToFirstPage = () => setPage(1);

  const handleTractorClick = (marktplaatsUrl: string | null) => {
    if (marktplaatsUrl) {
      window.open(marktplaatsUrl, '_blank');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-agri-green mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">Tractoren laden...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-red-600 mb-4">Er is een fout opgetreden bij het laden van de tractoren.</p>
            <Button onClick={() => window.location.reload()}>
              Probeer opnieuw
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Seo
        title="Tractoren te koop"
        description="Bekijk het actuele aanbod tractoren te koop bij VOF van Bladel. Gecontroleerd en met garantie."
        path="/tractoren-te-koop"
      />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-agri-green to-agri-red text-white py-20">
          <Breadcrumbs items={[{ label: 'Tractoren te koop' }]} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Tractoren te koop
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                Ontdek ons aanbod van kwaliteitstractoren. Alle tractoren zijn door ons gecontroleerd en voorzien van garantie.
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="bg-white rounded-xl shadow p-4 md:p-6 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Zoek op merk, model of titel..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetToFirstPage();
                }}
                className="pl-9"
              />
            </div>

            <Select
              value={brandFilter}
              onValueChange={(value) => {
                setBrandFilter(value);
                resetToFirstPage();
              }}
            >
              <SelectTrigger className="md:w-56">
                <SelectValue placeholder="Merk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle merken</SelectItem>
                {brandOptions.map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={sort}
              onValueChange={(value) => {
                setSort(value as SortOption);
                resetToFirstPage();
              }}
            >
              <SelectTrigger className="md:w-56">
                <SelectValue placeholder="Sorteren" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Nieuwst geplaatst</SelectItem>
                <SelectItem value="price-asc">Prijs: laag - hoog</SelectItem>
                <SelectItem value="price-desc">Prijs: hoog - laag</SelectItem>
                <SelectItem value="year-desc">Bouwjaar: nieuw - oud</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tractors Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {paginatedTractors.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedTractors.map((tractor) => (
                  <Card
                    key={tractor.id}
                    className="hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 bg-white border-2 border-gray-200 hover:border-agri-red relative"
                    onClick={() => handleTractorClick(tractor.marktplaats_url)}
                  >
                    {tractor.is_sold && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
                        <span className="text-white text-2xl font-bold transform -rotate-45">VERKOCHT</span>
                      </div>
                    )}
                    <CardHeader className="p-0">
                      <div className="relative">
                        <img
                          src={tractor.image_url || '/placeholder.svg'}
                          alt={tractor.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-4 right-4 bg-agri-red text-white px-3 py-1 rounded-full font-bold">
                          {formatPrice(tractor.price)}
                        </div>
                        {tractor.is_featured && (
                          <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                            Uitgelicht
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <CardTitle className="text-xl font-bold text-agri-green mb-3">
                        {tractor.title}
                      </CardTitle>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-2 text-agri-red" />
                          <span className="text-sm">Bouwjaar: {tractor.year}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Wrench className="h-4 w-4 mr-2 text-agri-red" />
                          <span className="text-sm">Draaiuren: {tractor.hours.toLocaleString('nl-NL')}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2 text-agri-red" />
                          <span className="text-sm">Locatie: {tractor.location}</span>
                        </div>
                      </div>

                      {tractor.description && (
                        <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                          {tractor.description}
                        </p>
                      )}

                      <Button
                        className="w-full bg-agri-red hover:bg-agri-red/90 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTractorClick(tractor.marktplaats_url);
                        }}
                        disabled={!tractor.marktplaats_url}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Bekijk op Marktplaats
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <Button
                    variant="outline"
                    disabled={currentPage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Vorige
                  </Button>
                  <span className="text-gray-600 px-4">
                    Pagina {currentPage} van {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Volgende
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 mb-4">Geen tractoren gevonden.</p>
              <p className="text-gray-500">Pas uw zoekopdracht of filters aan, of kom binnenkort terug voor nieuwe aanbiedingen.</p>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-agri-green mb-6">
              Interesse in een van onze tractoren?
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Neem contact met ons op voor meer informatie, een bezichtiging of proefrit.
              Al onze tractoren worden volledig gecontroleerd en voorzien van garantie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {siteConfig.contact.phone ? (
                <a href={getPhoneHref(siteConfig.contact.phone)}>
                  <Button size="lg" className="bg-agri-red hover:bg-agri-red/90 text-white font-semibold">
                    Bel ons direct
                  </Button>
                </a>
              ) : (
                <Button size="lg" disabled className="bg-agri-red/50 text-white font-semibold">
                  Telefoonnummer volgt
                </Button>
              )}
              <a href={`mailto:${siteConfig.contact.email}`}>
                <Button size="lg" variant="outline" className="border-agri-red text-agri-red hover:bg-agri-red hover:text-white">
                  Stuur een e-mail
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TractorenTeKoop;
