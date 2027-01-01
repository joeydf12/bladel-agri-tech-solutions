import { useMemo, useState } from 'react';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import MachineCard from '@/components/MachineCard';
import ContactButtons from '@/components/ContactButtons';
import { useStock } from '@/hooks/use-stock';
import { CATEGORIES } from '@/lib/stock';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'year-desc';

const PAGE_SIZE = 9;

const TractorenTeKoop = ({ cars = false }: { cars?: boolean }) => {
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [page, setPage] = useState(1);

  const { data: stock, isLoading, error } = useStock();
  const tractors = useMemo(() => stock?.filter((m) => (m.category === 'Auto') === cars), [stock, cars]);
  const [category, setCategory] = useState('all');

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

    if (category !== 'all') {
      result = result.filter((t) => t.category === category);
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

    // verkochte machines altijd onderaan
    return result.sort((a, b) => Number(a.is_sold) - Number(b.is_sold));
  }, [tractors, search, brandFilter, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredTractors.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedTractors = filteredTractors.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const resetToFirstPage = () => setPage(1);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-agri-green mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">Aanbod laden...</p>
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
            <p className="text-xl text-red-600 mb-4">Er is een fout opgetreden bij het laden van het aanbod.</p>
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
        title={cars ? "Auto's te koop" : "Machines te koop"}
        description="Bekijk het actuele aanbod tractoren te koop bij VOF van Bladel. Gecontroleerd en met garantie."
        path={cars ? '/garage/autos' : '/tractoren-te-koop'}
      />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-agri-green to-agri-red text-white py-10 md:pb-10 md:pb-16">
          <Breadcrumbs items={[{ label: cars ? "Auto's te koop" : 'Machines te koop' }]} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-14">
            <div className="text-center">
              <h1 className="text-3xl md:text-6xl font-bold mb-6">
                {cars ? "Auto's te koop" : 'Machines te koop'}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                {cars ? "Auto's uit ons eigen aanbod." : 'Tractoren en werktuigen uit ons eigen aanbod.'}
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

            {!cars && (
              <Select value={category} onValueChange={(value) => { setCategory(value); resetToFirstPage(); }}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="Categorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle categorieën</SelectItem>
                  {CATEGORIES.filter((c) => c !== 'Auto').map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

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
                  <MachineCard key={tractor.id} machine={tractor} />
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
              <p className="text-xl text-gray-600 mb-4">Niets gevonden.</p>
              <p className="text-gray-500">Pas uw zoekopdracht of filters aan, of kom binnenkort terug voor nieuwe aanbiedingen.</p>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-agri-green mb-6">
              Interesse {cars ? ' in een van onze auto\'s?' : ' in een van onze machines?'}
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Neem contact met ons op voor meer informatie, een bezichtiging of proefrit.
              Al onze tractoren worden volledig gecontroleerd en voorzien van garantie.
            </p>
            <p className="text-lg font-semibold text-agri-green mb-4">Zoekt u iets specifieks? Wij zoeken mee.</p>
            <div className="flex justify-center">
              <ContactButtons message="Hallo, ik zoek een machine: " />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TractorenTeKoop;
