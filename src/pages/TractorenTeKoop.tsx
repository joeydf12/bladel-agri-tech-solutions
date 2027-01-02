import { useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import MachineCard from '@/components/MachineCard';
import ContactButtons from '@/components/ContactButtons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStock } from '@/hooks/use-stock';
import { CATEGORIES, Machine } from '@/lib/stock';
import { images } from '@/config/images';

const PAGE_SIZE = 9;

const priceOf = (m: Machine, fallback: number) => (m.price_on_request || !m.price ? fallback : m.price);

const sorters: Record<string, { label: string; fn?: (a: Machine, b: Machine) => number }> = {
  newest: { label: 'Nieuwst geplaatst' },
  'price-asc': { label: 'Prijs: laag - hoog', fn: (a, b) => priceOf(a, Infinity) - priceOf(b, Infinity) },
  'price-desc': { label: 'Prijs: hoog - laag', fn: (a, b) => priceOf(b, -1) - priceOf(a, -1) },
  'year-desc': { label: 'Bouwjaar: nieuw - oud', fn: (a, b) => b.year - a.year },
};

const TractorenTeKoop = ({ cars = false }: { cars?: boolean }) => {
  // Filters staan in het adres, zodat "terug" vanaf een machine ze bewaart en je de lijst kunt delen.
  const [params, setParams] = useSearchParams();
  const search = params.get('zoek') ?? '';
  const brand = params.get('merk') ?? 'all';
  const category = params.get('soort') ?? 'all';
  const sort = params.get('volgorde') ?? 'newest';
  const page = Number(params.get('pagina')) || 1;

  const top = useRef<HTMLDivElement>(null);
  const goTo = (n: number) => {
    set('pagina', String(n));
    top.current?.scrollIntoView();
  };

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all' || value === 'newest') next.delete(key);
    else next.set(key, value);
    if (key !== 'pagina') next.delete('pagina');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const { data: stock, isLoading, error, refetch } = useStock();
  const own = useMemo(() => (stock ?? []).filter((m) => (m.category === 'Auto') === cars), [stock, cars]);
  const brands = useMemo(() => [...new Set(own.map((m) => m.brand))].sort(), [own]);

  const result = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = own.filter(
      (m) =>
        (!q || `${m.title} ${m.brand} ${m.model} ${m.ref_number ?? ''}`.toLowerCase().includes(q)) &&
        (brand === 'all' || m.brand === brand) &&
        (category === 'all' || m.category === category),
    );
    const fn = sorters[sort]?.fn;
    if (fn) list.sort(fn);
    // verkochte machines altijd onderaan
    return list.sort((a, b) => Number(a.is_sold) - Number(b.is_sold));
  }, [own, search, brand, category, sort]);

  const pages = Math.max(1, Math.ceil(result.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = result.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const filtered = search || brand !== 'all' || category !== 'all';
  const noun = cars ? (result.length === 1 ? 'auto' : "auto's") : result.length === 1 ? 'machine' : 'machines';
  const title = cars ? "Auto's te koop" : 'Machines te koop';
  const seoTitle = cars ? "Occasions: auto's te koop in Herpt" : 'Tractoren en machines te koop in Herpt';

  return (
    <Layout>
      <Seo
        title={seoTitle}
        description={cars ? "Gebruikte auto's te koop bij VOF van Bladel in Herpt." : 'Tractoren, maaiers en werktuigen te koop bij VOF van Bladel in Herpt.'}
        path={cars ? '/garage/autos' : '/tractoren-te-koop'}
      />
      <PageHero
        title={title}
        intro={cars ? "Auto's uit ons eigen aanbod." : 'Tractoren en werktuigen uit ons eigen aanbod.'}
        image={cars ? images.werkplaats : images.oogst}
      />

      <div ref={top} className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-2 md:flex gap-3">
          <div className="relative col-span-2 md:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              type="search"
              aria-label="Zoeken"
              placeholder="Merk, model of referentie"
              value={search}
              onChange={(e) => set('zoek', e.target.value)}
              className="pl-9 h-12 text-base"
            />
          </div>
          {!cars && (
            <Select value={category} onValueChange={(v) => set('soort', v)}>
              <SelectTrigger className="md:w-48 h-12" aria-label="Soort"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle soorten</SelectItem>
                {CATEGORIES.filter((c) => c !== 'Auto').map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
          <Select value={brand} onValueChange={(v) => set('merk', v)}>
            <SelectTrigger className="md:w-48 h-12" aria-label="Merk"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Alle merken</SelectItem>
              {brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={(v) => set('volgorde', v)}>
            <SelectTrigger className={`md:w-56 h-12 ${cars ? '' : 'col-span-2'}`} aria-label="Volgorde"><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(sorters).map(([key, s]) => <SelectItem key={key} value={key}>{s.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <h2 className="sr-only">Aanbod</h2>
        <p className="mt-5 mb-4 text-gray-600" aria-live="polite">
          {!isLoading && !error && `${result.length} ${noun}`}
          {filtered && (
            <button onClick={() => setParams({}, { replace: true })} className="ml-3 font-semibold text-agri-red underline">
              Filters wissen
            </button>
          )}
        </p>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Aanbod laden">
            {[0, 1, 2].map((i) => <div key={i} className="h-80 rounded-2xl bg-steel animate-pulse" />)}
          </div>
        ) : error ? (
          <div className="py-12">
            <p className="text-lg mb-4">Het aanbod kon niet worden geladen. Controleer uw internet en probeer het opnieuw.</p>
            <Button onClick={() => refetch()}>Opnieuw proberen</Button>
          </div>
        ) : shown.length === 0 ? (
          <p className="py-12 text-lg text-gray-600">
            {filtered ? 'Niets gevonden met deze filters.' : `Op dit moment staan er geen ${cars ? "auto's" : 'machines'} online.`}
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((m, i) => <MachineCard key={m.id} machine={m} priority={i === 0} />)}
          </div>
        )}

        {pages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            <Button variant="outline" disabled={current === 1} onClick={() => goTo(current - 1)}>Vorige</Button>
            <span className="text-gray-600 px-3">Pagina {current} van {pages}</span>
            <Button variant="outline" disabled={current === pages} onClick={() => goTo(current + 1)}>Volgende</Button>
          </div>
        )}
      </div>

      <section className="bg-steel py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-3">Zoekt u iets specifieks?</h2>
          <p className="text-lg text-gray-700 mb-6">Laat weten wat u zoekt, dan kijken we mee.</p>
          <ContactButtons message={cars ? 'Hallo, ik zoek een auto: ' : 'Hallo, ik zoek een machine: '} />
        </div>
      </section>
    </Layout>
  );
};

export default TractorenTeKoop;
