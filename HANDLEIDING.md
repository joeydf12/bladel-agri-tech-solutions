# Handleiding website VOF van Bladel

## Inloggen in het beheer

Ga naar `/admin` (of tik onderaan de site op **Beheer**).

Een beheerder toevoegen (eenmalig, door de websitebouwer):

1. Supabase → project → Authentication → Users → **Add user**, met "Auto Confirm User" aan.
2. Supabase → SQL Editor:
   `insert into public.vofvb_admins select id from auth.users where email = 'naam@voorbeeld.nl';`

## Een machine of auto plaatsen

1. Tik op **Nieuwe machine of auto**.
2. Vul titel, merk, model, bouwjaar en uren in. Bij een auto kies je categorie **Auto**; uren wordt dan kilometerstand.
3. Tik op **Foto's toevoegen**. Je kunt er meerdere tegelijk kiezen. Met **Voorop** maak je er de hoofdfoto van.
4. Geen prijs tonen? Vink **Prijs op aanvraag** aan.
5. Tik op **Toevoegen**.

## Verkocht, gereserveerd, verbergen

- **Markeer verkocht**: het aanbod blijft nog 4 weken zichtbaar als "Verkocht".
- **Gereserveerd**: aanvinken bij Bewerken.
- Vinkje **Beschikbaar** uit: niet meer op de website, wel bewaard.

## Webshop

Tabblad **Webshop** → **Nieuw Product**. Er wordt niet online betaald; klanten mailen of komen langs.

## Telefoonnummer, WhatsApp, openingstijden

Deze staan in `src/config/site.ts`. Zodra een nummer is ingevuld, verschijnen de bel- en WhatsApp-knoppen vanzelf.
Daarna opnieuw bouwen (`npm run build`). Vercel doet dat automatisch na een push.
Op Nederlandse feestdagen toont de site "Vandaag gesloten". Werken jullie dan wel, pas dan `isHoliday` aan in `src/lib/contact.ts`.
De openingstijden staan ook in `src/lib/contact.ts` (Nu open) en `src/components/LocalBusinessSchema.tsx` (Google).

## Online zetten op myphp (PHP-hosting)

1. Pak `bladel-website-myphp.zip` uit in de hoofdmap van de website (vaak `public_html`).
2. Controleer dat ook het verborgen bestand `.htaccess` is meegekomen. Zonder dat geven adressen als `/contact` een foutmelding.
3. Open de site en test `/contact` en `/admin`.

Machines en producten staan in Supabase en hoeven niet opnieuw geüpload te worden.
Na een wijziging aan de website zelf moet je wel een nieuw pakket uploaden.

Gebruik je een ander domein dan `www.vofvanbladel.nl`? Pas het dan aan in `src/config/site.ts`, `public/sitemap.xml` en `public/robots.txt`.

## Nog te controleren vóór livegang

- Telefoonnummer, WhatsApp, KvK- en btw-nummer
- Postcode van de Bernsestraat
- Teksten "24/7 bereikbaar", "erkend dealer" en de APK-diensten
- Sfeerfoto's vervangen door eigen foto's (`src/config/images.ts`)
- Testmachines en testproducten (beginnen met "TEST") verwijderen

## Let op bij Supabase

Een gratis Supabase-project kan na een tijd zonder gebruik gepauzeerd worden. De machines en producten
verschijnen dan niet. Herstellen kan in het Supabase-dashboard.
