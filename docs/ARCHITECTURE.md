# ARCHITECTURE

## Stack
| Laag | Keuze |
| --- | --- |
| Website | Next.js (App Router), pagina's statisch gegenereerd, geen server-logica; React alleen voor interactieve onderdelen (menu, dropdowns, lopende balk) |
| Taal | TypeScript |
| Styling | Tailwind CSS, tokens uit `DESIGN_SYSTEM.md` als CSS-variabelen |
| Content | Typed contentbestanden en Markdown in Git |
| Hosting | Vercel (jouw standaard): HTTPS, previews, rollback; Royal wordt eigenaar van het account/domein |
| Integraties | WhatsApp-link, telefoon, mailto, Facebook/Instagram-links, externe route-link; optioneel Fresha |
| Beheer | Giorgio verwerkt gecontroleerde updates |

Geen database, eigen API, e-mailverzending, authenticatie, CMS of server-side boekingslogica. Leg exacte versies vast in het lockbestand.

## Architectuur
Contentbestanden + componenten → buildcontrole → statische HTML/CSS/afbeeldingen → CDN → bezoeker. Kleine scripts alleen voor menu en eventuele toegestane metingen. Hoofdinhoud en contactlinks werken zonder JavaScript. De site werkt ook als Facebook onbereikbaar is.

## Datamodel
**Bedrijf** (één bron): naam, adres, plaats, telefoon (E.164), WhatsApp-nummer (apart veld), e-mail, Facebook-URL, Instagram-URL (na controle), openingstijden, bron, verificatiestatus, controledatum. Coördinaten optioneel.

**Behandeling**: id, slug, categorie, naam, korte en lange omschrijving, afbeelding + alt, prijs, duur, `priceMode` (`fixed` | `from` | `on_request` | `unconfirmed`), `priceStatus` (`verified` | `historical` | `placeholder`), `durationStatus`, bron-URL, status (`draft` | `verified` | `archived`), publicatievlag. De productiebuild faalt bij gepubliceerde records met `placeholder`, `historical` of `unconfirmed`. Bedragen numeriek met valuta SRD.

**Site-config**: tekst en actie van de lopende balk, menu-items, en schakelaars `giftcard.enabled`, `booking.fresha.enabled` (+ basis-URL), `reviews.enabled`, `lang.en.enabled`.

## Integraties
- **WhatsApp:** `https://wa.me/<nummer zonder + en spaties>?text=<URL-gecodeerde tekst>`; pas gebruiken na nummercontrole. Een link, geen API.
- **Fresha (optioneel):** alleen als Royal bevestigt dat het account actueel is. Uit = geen knop. Per behandeling optionele `freshaUrl`.
- **Cadeaubon (als bevestigd):** knop naar WhatsApp met voorgevuld bericht; betaling en uitgifte buiten de site. Online betalen via lokale gateway (zoals Mope of Uni5Pay+) is later en vereist eerst controle van voorwaarden en beschikbaarheid; Mollie/Stripe voor EUR-bonnen zijn niet bevestigd voor een Surinaamse ondernemer.
- **Domein:** royalwellnesslounge.com wordt blijkbaar al voor e-mail gebruikt. Bij DNS-wijzigingen blijven MX-, SPF- en DKIM-records onaangeroerd.

## Beveiliging
| Risico | Maatregel |
| --- | --- |
| Overname hosting/domein/repo | MFA, weinig beheerders, herstelgegevens bij Royal |
| Ongewenste wijziging | Versiebeheer, previewcontrole, rollback |
| Gelekte sleutels | Geen secrets in Git, code of buildoutput |
| Kwetsbare dependency | Weinig pakketten, lockbestand, `npm audit` voor livegang en bij updates |
| Onveilige scripts/embeds | Geen standaard social feeds of trackers; geen willekeurige HTML-injectie |
| Uitgaande links | `rel="noopener noreferrer"`, bestemmingen controleren |
| Browserbeveiliging | HTTPS, CSP afgestemd op werkelijk gebruikte bronnen en getest, `nosniff`, referrerbeleid; HSTS pas na controle van HTTPS en subdomeinen |
| Misbruik e-maildomein | SPF, DKIM, DMARC controleren |
| Betaalgegevens | Geen kaart- of rekeninggegevens op de site |

Niet van toepassing: sessies, SQL-injectie, CSRF, rate limiting, uploads, threat model. Heropenen als zulke functies worden toegevoegd.

## Privacy
Geen advertentiepixels, session replay, automatisch geladen kaart- of socialembeds; externe diensten pas na bewuste klik. De site verzamelt geen intake- of gezondheidsgegevens. Privacyverklaring beschrijft feitelijk: hostinglogs, WhatsApp/Meta na doorklikken, eventuele cookieloze meting. Leg met Royal vast wie berichten beheert en hoelang gegevens nodig zijn; verzin geen bewaartermijn. Suriname valt niet onder de AVG; die kan gelden zodra EU-bezoekers actief worden bediend (bijv. cadeaubonnen voor de diaspora). Lokale privacyregels zijn niet geverifieerd; dit is geen juridisch oordeel. Cookiebanner alleen als een gekozen dienst toestemming vereist.

## Bouwvolgorde
Project initialiseren → tokens, fonts, basislayout → lopende balk en header → hero en homepage → behandeldatamodel met buildcontrole → behandeldetail → overige pagina's → metadata/structured data → inhoudscontrole en tests.
