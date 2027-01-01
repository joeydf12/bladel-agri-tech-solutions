import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { Edit, Trash2, Plus, Tractor as TractorIcon, Package } from 'lucide-react';
import { CATEGORIES } from '@/lib/stock';
import ImageUploadField from '@/components/ImageUploadField';
import PhotoManager from '@/components/PhotoManager';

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
    is_reserved?: boolean | null;
    category?: string | null;
    price_on_request?: boolean | null;
    vat_note?: string | null;
    image_urls?: string[] | null;
    ref_number?: number | null;
}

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

const emptyTractor = (): Tractor => ({
    id: '',
    title: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    hours: 0,
    price: 0,
    location: 'Herpt',
    description: '',
    image_url: '',
    marktplaats_url: '',
    is_featured: false,
    is_available: true,
    is_sold: false,
});

const emptyProduct = (): Product => ({
    id: '',
    name: '',
    category: '',
    description: '',
    price: null,
    price_on_request: false,
    image_url: '',
    is_available: true,
    is_featured: false,
});

const withHttps = (url: string | null) => {
    const u = url?.trim();
    return u ? (/^https?:\/\//i.test(u) ? u : `https://${u}`) : '';
};

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { toast } = useToast();
    const navigate = useNavigate();

    const [saving, setSaving] = useState(false);
    const [search, setSearch] = useState('');
    const [uploading, setUploading] = useState(false);
    // Zoals het formulier was bij openen, om niet per ongeluk wijzigingen weg te gooien
    const opened = useRef('');

    // Tractoren
    const [tractors, setTractors] = useState<Tractor[]>([]);
    const [loadingTractors, setLoadingTractors] = useState(true);
    const [editingTractor, setEditingTractor] = useState<Tractor | null>(null);
    const [isTractorDialogOpen, setIsTractorDialogOpen] = useState(false);

    // Zijn de nieuwe databasekolommen al aangemaakt (migratie websiteplan)?
    const [extended, setExtended] = useState(false);

    // Producten (webshop)
    const [products, setProducts] = useState<Product[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) await openPanel();
    };

    const openPanel = async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data: isAdmin } = await (supabase.rpc as any)('is_vofvb_admin');
        if (!isAdmin) {
            await supabase.auth.signOut({ scope: 'local' });
            toast({ title: 'Geen toegang', description: 'Dit account is geen beheerder van deze website.', variant: 'destructive' });
            return;
        }
        setIsAuthenticated(true);
        fetchTractors();
        fetchProducts();
    };

    const openTractor = (t: Tractor) => {
        opened.current = JSON.stringify(t);
        setEditingTractor(t);
        setIsTractorDialogOpen(true);
    };
    const openProduct = (p: Product) => {
        opened.current = JSON.stringify(p);
        setEditingProduct(p);
        setIsProductDialogOpen(true);
    };
    const mayClose = (current: unknown) =>
        JSON.stringify(current) === opened.current || window.confirm('Je wijzigingen zijn niet opgeslagen. Toch sluiten?');
    const closeTractor = () => { if (mayClose(editingTractor)) setIsTractorDialogOpen(false); };
    const closeProduct = () => { if (mayClose(editingProduct)) setIsProductDialogOpen(false); };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const { error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) {
            toast({ title: 'Login mislukt', description: error.message === 'Invalid login credentials'
                    ? 'E-mailadres of wachtwoord klopt niet.'
                    : 'Controleer uw internet en probeer het opnieuw.', variant: 'destructive' });
        } else {
            await openPanel();
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut({ scope: 'local' });
        setIsAuthenticated(false);
        navigate('/admin');
    };

    // ---------- Tractoren ----------

    const fetchTractors = async () => {
        supabase.from('tractors').select('ref_number').limit(1).then(({ error }) => setExtended(!error));
        try {
            const { data, error } = await supabase
                .from('tractors')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setTractors(data || []);
        } catch (error) {
            console.error('Error fetching tractors:', error);
            toast({ title: 'Fout bij ophalen tractoren', variant: 'destructive' });
        } finally {
            setLoadingTractors(false);
        }
    };

    const handleDeleteTractor = async (id: string) => {
        if (!window.confirm('Weet je zeker dat je dit aanbod wilt verwijderen?')) return;
        try {
            const { data, error } = await supabase.from('tractors').delete().eq('id', id).select('id');
            if (error || !data?.length) throw error ?? new Error('Niets verwijderd');
            setTractors(tractors.filter((t) => t.id !== id));
            toast({ title: 'Verwijderd' });
        } catch (error) {
            console.error('Error deleting tractor:', error);
            toast({ title: 'Fout bij verwijderen', variant: 'destructive' });
        }
    };

    const toggleSold = async (tractor: Tractor) => {
        const is_sold = !tractor.is_sold;
        const { data, error } = await supabase.from('tractors').update({ is_sold }).eq('id', tractor.id).select('id');
        if (error || !data?.length) {
            toast({ title: 'Wijzigen mislukt', variant: 'destructive' });
            return;
        }
        setTractors((list) => list.map((t) => (t.id === tractor.id ? { ...t, is_sold } : t)));
        toast({ title: is_sold ? 'Gemarkeerd als verkocht' : 'Weer te koop gezet' });
    };

    const handleSaveTractor = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingTractor || saving) return;
        setSaving(true);

        const payload = {
            title: editingTractor.title,
            brand: editingTractor.brand,
            model: editingTractor.model,
            year: editingTractor.year,
            hours: editingTractor.hours,
            price: editingTractor.price,
            location: editingTractor.location,
            description: editingTractor.description,
            image_url: editingTractor.image_url,
            marktplaats_url: withHttps(editingTractor.marktplaats_url),
            is_featured: editingTractor.is_featured,
            is_available: editingTractor.is_available,
            is_sold: editingTractor.is_sold,
            ...(extended && {
                is_reserved: editingTractor.is_reserved ?? false,
                category: editingTractor.category || null,
                price_on_request: editingTractor.price_on_request ?? false,
                vat_note: editingTractor.vat_note || null,
                image_urls: editingTractor.image_urls ?? [],
            }),
        };

        try {
            if (editingTractor.id) {
                const { data, error } = await supabase.from('tractors').update(payload).eq('id', editingTractor.id).select('id');
                if (error || !data?.length) throw error ?? new Error('Niets gewijzigd');
                setTractors(tractors.map((t) => (t.id === editingTractor.id ? { ...editingTractor, ...payload } : t)));
                toast({ title: 'Bijgewerkt' });
            } else {
                const { data, error } = await supabase.from('tractors').insert([payload]).select().single();
                if (error) throw error;
                setTractors([data, ...tractors]);
                toast({ title: 'Toegevoegd' });
            }
            setIsTractorDialogOpen(false);
        } catch (error) {
            console.error('Error saving tractor:', error);
            toast({ title: 'Fout bij opslaan', variant: 'destructive' });
        } finally {
            setSaving(false);
        }
    };

    // ---------- Producten (webshop) ----------

    const fetchProducts = async () => {
        try {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProducts(data || []);
        } catch (error) {
            console.error('Error fetching products:', error);
            toast({ title: 'Fout bij ophalen producten', variant: 'destructive' });
        } finally {
            setLoadingProducts(false);
        }
    };

    const handleDeleteProduct = async (id: string) => {
        if (!window.confirm('Weet je zeker dat je dit product wilt verwijderen?')) return;
        try {
            const { data, error } = await supabase.from('products').delete().eq('id', id).select('id');
            if (error || !data?.length) throw error ?? new Error('Niets verwijderd');
            setProducts(products.filter((p) => p.id !== id));
            toast({ title: 'Product verwijderd' });
        } catch (error) {
            console.error('Error deleting product:', error);
            toast({ title: 'Fout bij verwijderen', variant: 'destructive' });
        }
    };

    const handleSaveProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingProduct || saving) return;
        setSaving(true);

        const payload = {
            name: editingProduct.name,
            category: editingProduct.category || 'Overig',
            description: editingProduct.description,
            price: editingProduct.price_on_request ? null : editingProduct.price,
            price_on_request: editingProduct.price_on_request,
            image_url: editingProduct.image_url,
            is_available: editingProduct.is_available,
            is_featured: editingProduct.is_featured,
        };

        try {
            if (editingProduct.id) {
                const { data, error } = await supabase.from('products').update(payload).eq('id', editingProduct.id).select('id');
                if (error || !data?.length) throw error ?? new Error('Niets gewijzigd');
                setProducts(products.map((p) => (p.id === editingProduct.id ? editingProduct : p)));
                toast({ title: 'Product bijgewerkt' });
            } else {
                const { data, error } = await supabase.from('products').insert([payload]).select().single();
                if (error) throw error;
                setProducts([data, ...products]);
                toast({ title: 'Product toegevoegd' });
            }
            setIsProductDialogOpen(false);
        } catch (error) {
            console.error('Error saving product:', error);
            toast({ title: 'Fout bij opslaan', variant: 'destructive' });
        } finally {
            setSaving(false);
        }
    };

    if (!isAuthenticated) {
        return (
            <>
            <Toaster />
            <Helmet><title>Beheer | VOF van Bladel</title><meta name="robots" content="noindex" /></Helmet>
            <main className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <h1 className="text-2xl font-bold text-center">Inloggen beheer</h1>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <Label htmlFor="email">E-mailadres</Label>
                                <Input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>
                            <div>
                                <Label htmlFor="password">Wachtwoord</Label>
                                <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            </div>
                            <Button type="submit" className="w-full">Inloggen</Button>
                            <a href="/" className="block text-center text-sm underline">Terug naar de website</a>
                        </form>
                    </CardContent>
                </Card>
            </main>
            </>
        );
    }

    return (
        <div className="container mx-auto py-8 px-4">
            <Toaster />
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Beheer</h1>
                <Button variant="outline" onClick={handleLogout}>Uitloggen</Button>
            </div>

            <Tabs defaultValue="tractors">
                <TabsList className="mb-8">
                    <TabsTrigger value="tractors" className="flex items-center gap-2 text-gray-700">
                        <TractorIcon className="h-4 w-4" /> Machines en auto's
                    </TabsTrigger>
                    <TabsTrigger value="products" className="flex items-center gap-2 text-gray-700">
                        <Package className="h-4 w-4" /> Webshop
                    </TabsTrigger>
                </TabsList>

                {/* ---------- Tractoren tab ---------- */}
                <TabsContent value="tractors">
                    <div className="flex justify-end mb-6">
                        <Button onClick={() => openTractor(emptyTractor())}>
                            <Plus className="mr-2 h-4 w-4" /> Nieuwe machine of auto
                        </Button>
                    </div>

                    <Input
                        className="mb-6 h-12 text-base"
                        aria-label="Zoek in je aanbod"
                        placeholder="Zoek op titel, merk, model of referentie"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {loadingTractors ? (
                        <div className="text-center">Laden...</div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tractors
                                .filter((t) => `${t.title} ${t.brand} ${t.model} ${t.ref_number ?? ''}`.toLowerCase().includes(search.trim().toLowerCase()))
                                .map((tractor) => (
                                <Card key={tractor.id} className="relative">
                                    {tractor.image_url && (
                                        <img src={tractor.image_url} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover rounded-t-lg" />
                                    )}
                                    <CardHeader>
                                        <CardTitle>{tractor.title}{tractor.ref_number ? ` (ref. ${tractor.ref_number})` : ''}</CardTitle>
                                        <p className="text-sm font-semibold">
                                            {tractor.is_sold ? 'Verkocht' : tractor.is_reserved ? 'Gereserveerd' : 'Beschikbaar'}
                                            {!tractor.is_available && ', verborgen op de website'}
                                        </p>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <p><strong>Merk:</strong> {tractor.brand}</p>
                                            <p><strong>Model:</strong> {tractor.model}</p>
                                            <p><strong>Bouwjaar:</strong> {tractor.year}</p>
                                            <p><strong>{tractor.category === 'Auto' ? 'Kilometerstand' : 'Uren'}:</strong> {tractor.hours.toLocaleString('nl-NL')}</p>
                                            <p><strong>Prijs:</strong> €{tractor.price.toLocaleString('nl-NL')}</p>
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                <Button variant="outline" size="sm" onClick={() => toggleSold(tractor)}>
                                                    {tractor.is_sold ? 'Weer te koop' : 'Markeer verkocht'}
                                                </Button>
                                                <Button variant="outline" size="sm" onClick={() => openTractor(tractor)}>
                                                    <Edit className="h-4 w-4 mr-2" /> Bewerken
                                                </Button>
                                                <Button variant="destructive" size="sm" className="bg-red-700 hover:bg-red-800" onClick={() => handleDeleteTractor(tractor.id)}>
                                                    <Trash2 className="h-4 w-4 mr-2" /> Verwijderen
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </TabsContent>

                {/* ---------- Producten tab ---------- */}
                <TabsContent value="products">
                    <div className="flex justify-end mb-6">
                        <Button onClick={() => openProduct(emptyProduct())}>
                            <Plus className="mr-2 h-4 w-4" /> Nieuw Product
                        </Button>
                    </div>

                    {loadingProducts ? (
                        <div className="text-center">Laden...</div>
                    ) : products.length === 0 ? (
                        <div className="text-center text-gray-500 py-12">
                            Nog geen producten. Voeg je eerste product toe voor de webshop-pagina.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map((product) => (
                                <Card key={product.id} className="relative">
                                    <CardHeader>
                                        <CardTitle>{product.name}</CardTitle>
                                        {!product.is_available && <p className="text-sm font-semibold">Verborgen op de website</p>}
                                        <p className="text-sm text-gray-500">{product.category}</p>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <p>
                                                <strong>Prijs:</strong>{' '}
                                                {product.price_on_request || product.price === null
                                                    ? 'Op aanvraag'
                                                    : new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(product.price)}
                                            </p>
                                            {product.is_featured && <p className="text-agri-red font-semibold text-sm">Uitgelicht</p>}
                                            <div className="flex space-x-2 mt-4">
                                                <Button variant="outline" size="sm" onClick={() => openProduct(product)}>
                                                    <Edit className="h-4 w-4 mr-2" /> Bewerken
                                                </Button>
                                                <Button variant="destructive" size="sm" className="bg-red-700 hover:bg-red-800" onClick={() => handleDeleteProduct(product.id)}>
                                                    <Trash2 className="h-4 w-4 mr-2" /> Verwijderen
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </TabsContent>
            </Tabs>

            {/* ---------- Tractor dialoog ---------- */}
            <Dialog open={isTractorDialogOpen} onOpenChange={(open) => !open && closeTractor()}>
                <DialogContent onInteractOutside={(e) => e.preventDefault()} className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingTractor?.id ? 'Bewerken' : 'Nieuwe machine of auto'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSaveTractor} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="title">Titel</Label>
                                <Input id="title" value={editingTractor?.title || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, title: e.target.value } : null)} required />
                            </div>
                            <div>
                                <Label htmlFor="brand">Merk</Label>
                                <Input id="brand" value={editingTractor?.brand || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, brand: e.target.value } : null)} required />
                            </div>
                            <div>
                                <Label htmlFor="model">Model</Label>
                                <Input id="model" value={editingTractor?.model || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, model: e.target.value } : null)} required />
                            </div>
                            <div>
                                <Label htmlFor="year">Bouwjaar</Label>
                                <Input id="year" type="number" value={editingTractor?.year || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, year: parseInt(e.target.value) || 0 } : null)} required />
                            </div>
                            <div>
                                <Label htmlFor="hours">{editingTractor?.category === 'Auto' ? 'Kilometerstand' : 'Uren'}</Label>
                                <Input id="hours" type="number" inputMode="numeric" min="0" placeholder="0" value={editingTractor?.hours || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, hours: parseInt(e.target.value) || 0 } : null)} />
                            </div>
                            <div>
                                <Label htmlFor="price">Prijs</Label>
                                <Input id="price" type="number" inputMode="decimal" min="0" step="0.01" placeholder="Prijs op aanvraag" value={editingTractor?.price || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, price: parseFloat(e.target.value) || 0 } : null)} />
                            </div>
                            <div>
                                <Label htmlFor="location">Locatie</Label>
                                <Input id="location" value={editingTractor?.location || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, location: e.target.value } : null)} required />
                            </div>
                            <div>
                                <Label htmlFor="marktplaats_url">Marktplaats URL</Label>
                                <Input id="marktplaats_url" value={editingTractor?.marktplaats_url || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, marktplaats_url: e.target.value } : null)} />
                            </div>
                        </div>

                        <PhotoManager
                            photos={[editingTractor?.image_url, ...(editingTractor?.image_urls ?? [])].filter(Boolean) as string[]}
                            onBusy={setUploading}
                            onChange={(update) => setEditingTractor((p) => {
                                if (!p) return null;
                                const [first = '', ...rest] = update([p.image_url, ...(p.image_urls ?? [])].filter(Boolean) as string[]);
                                return { ...p, image_url: first, image_urls: rest };
                            })}
                        />

                        {extended ? (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="category">Categorie</Label>
                                    <select id="category" className="block w-full border rounded-md h-10 px-2" value={editingTractor?.category || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, category: e.target.value } : null)}>
                                        <option value="">Geen</option>
                                        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <Label htmlFor="vat">Btw</Label>
                                    <select id="vat" className="block w-full border rounded-md h-10 px-2" value={editingTractor?.vat_note || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, vat_note: e.target.value } : null)}>
                                        <option value="">Niet vermelden</option>
                                        <option>excl. btw</option>
                                        <option>incl. btw</option>
                                    </select>
                                </div>
                                <label className="flex items-center space-x-2">
                                    <input type="checkbox" checked={editingTractor?.is_reserved || false} onChange={(e) => setEditingTractor((p) => p ? { ...p, is_reserved: e.target.checked } : null)} />
                                    <span>Gereserveerd</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <input type="checkbox" checked={editingTractor?.price_on_request || false} onChange={(e) => setEditingTractor((p) => p ? { ...p, price_on_request: e.target.checked } : null)} />
                                    <span>Prijs op aanvraag</span>
                                </label>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">Voer de database-migratie uit voor categorie, btw, extra foto's en de status Gereserveerd.</p>
                        )}

                        <div>
                            <Label htmlFor="description">Beschrijving</Label>
                            <Textarea id="description" value={editingTractor?.description || ''} onChange={(e) => setEditingTractor((p) => p ? { ...p, description: e.target.value } : null)} />
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={editingTractor?.is_featured || false} onChange={(e) => setEditingTractor((p) => p ? { ...p, is_featured: e.target.checked } : null)} />
                                <span>Uitgelicht</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={editingTractor?.is_available || false} onChange={(e) => setEditingTractor((p) => p ? { ...p, is_available: e.target.checked } : null)} />
                                <span>Beschikbaar</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={editingTractor?.is_sold || false} onChange={(e) => setEditingTractor((p) => p ? { ...p, is_sold: e.target.checked } : null)} />
                                <span>Verkocht</span>
                            </label>
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={closeTractor}>Annuleren</Button>
                            <Button type="submit" disabled={saving || uploading}>{editingTractor?.id ? 'Opslaan' : 'Toevoegen'}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* ---------- Product dialoog ---------- */}
            <Dialog open={isProductDialogOpen} onOpenChange={(open) => !open && closeProduct()}>
                <DialogContent onInteractOutside={(e) => e.preventDefault()} className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingProduct?.id ? 'Product Bewerken' : 'Nieuw Product'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSaveProduct} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="name">Naam</Label>
                                <Input id="name" value={editingProduct?.name || ''} onChange={(e) => setEditingProduct((p) => p ? { ...p, name: e.target.value } : null)} required />
                            </div>
                            <div>
                                <Label htmlFor="category">Categorie</Label>
                                <Input id="category" value={editingProduct?.category || ''} onChange={(e) => setEditingProduct((p) => p ? { ...p, category: e.target.value } : null)} placeholder="bv. Onderdelen, Accessoires, Gebruikte machines" required />
                            </div>
                            <div>
                                <Label htmlFor="p_price">Prijs (€)</Label>
                                <Input
                                    id="p_price"
                                    type="number"
                                    inputMode="decimal"
                                    min="0"
                                    step="0.01"
                                    disabled={editingProduct?.price_on_request}
                                    value={editingProduct?.price ?? ''}
                                    onChange={(e) => setEditingProduct((p) => p ? { ...p, price: e.target.value ? parseFloat(e.target.value) : null } : null)}
                                />
                            </div>
                            <div className="flex items-end pb-2">
                                <label className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        checked={editingProduct?.price_on_request || false}
                                        onChange={(e) => setEditingProduct((p) => p ? { ...p, price_on_request: e.target.checked } : null)}
                                    />
                                    <span>Prijs op aanvraag</span>
                                </label>
                            </div>
                        </div>

                        <ImageUploadField
                            label="Afbeelding"
                            value={editingProduct?.image_url || ''}
                            folder="products"
                            onBusy={setUploading}
                            onChange={(url) => setEditingProduct((p) => p ? { ...p, image_url: url } : null)}
                        />

                        <div>
                            <Label htmlFor="p_description">Beschrijving</Label>
                            <Textarea id="p_description" value={editingProduct?.description || ''} onChange={(e) => setEditingProduct((p) => p ? { ...p, description: e.target.value } : null)} />
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={editingProduct?.is_featured || false} onChange={(e) => setEditingProduct((p) => p ? { ...p, is_featured: e.target.checked } : null)} />
                                <span>Uitgelicht</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={editingProduct?.is_available || false} onChange={(e) => setEditingProduct((p) => p ? { ...p, is_available: e.target.checked } : null)} />
                                <span>Beschikbaar</span>
                            </label>
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={closeProduct}>Annuleren</Button>
                            <Button type="submit" disabled={saving || uploading}>{editingProduct?.id ? 'Opslaan' : 'Toevoegen'}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Admin;
