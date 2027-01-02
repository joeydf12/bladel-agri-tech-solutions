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

Deze staan in `src/config/site.ts` (de veelgestelde vragen nemen ze vanzelf over). Zodra een nummer is ingevuld, verschijnen de bel- en WhatsApp-knoppen vanzelf.
Daarna opnieuw bouwen (`npm run build`). Vercel doet dat automatisch na een push.
Op Nederlandse feestdagen toont de site "Vandaag gesloten". Werken jullie dan wel, pas dan `isHoliday` aan in `src/lib/contact.ts`.
De openingstijden staan ook in `src/lib/contact.ts` (Nu open) en `src/components/LocalBusinessSchema.tsx` (Google).

## Online zetten op myphp (PHP-hosting)

1. Pak `bladel-website-myphp.zip` uit in de hoofdmap van de website (vaak `public_html`). Haal de standaard welkomstpagina van de hoster daar weg.
2. Controleer dat ook het verborgen bestand `.htaccess` is meegekomen. Zonder dat geven adressen als `/contact` een foutmelding.
3. Open en test: `/contact`, `/admin`, een machine uit het aanbod en `/sitemap.xml` (daar horen de machines in te staan).

Machines en producten staan in Supabase en hoeven niet opnieuw geüpload te worden.
Na een wijziging aan de website zelf moet je wel een nieuw pakket uploaden.

Gebruik je een ander domein dan `www.vofvanbladel.nl`? Pas het dan aan in `src/config/site.ts`, `public/supabase.inc.php`, `public/robots.txt` en `index.html`.

## Gevonden worden (Google en AI-assistenten)

- Bij het bouwen krijgt elke pagina vaste HTML, zodat ook zoekmachines zonder JavaScript alles lezen.
- `machine.php` geeft op de eigen hosting elke machine een eigen titel, foto en prijs. `sitemap.php` zet ze in de sitemap. Op Vercel werkt dit niet.
- Veelgestelde vragen staan in `src/data/faq.ts`. Zet er alleen in wat zeker klopt.

## Nog te controleren vóór livegang

- Telefoonnummer 0416-662255, KvK 57262071 en postcode 5255 PA: uit openbare gidsen, nog niet door de eigenaren bevestigd
- Of de mailadressen info@ en service@vofvanbladel.nl echt bestaan. Alle mailknoppen gebruiken info@
- WhatsApp- en btw-nummer
- Openingstijden, "24/7 bereikbaar", "erkend dealer" en de APK-diensten
- Sfeerfoto's vervangen door eigen foto's (`src/config/images.ts`)
- Testmachines en testproducten (beginnen met "TEST") verwijderen

## Let op bij Supabase

Een gratis Supabase-project kan na een tijd zonder gebruik gepauzeerd worden. De machines en producten
verschijnen dan niet. Herstellen kan in het Supabase-dashboard.
