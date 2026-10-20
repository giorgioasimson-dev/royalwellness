# ROADMAP — 12 fasen (ingevuld voor Royal Wellness Lounge)

Versie 2.0 · 20 oktober 2026. Bouwplan: ontwerp, implementatie en controles zijn nog niet uitgevoerd. Details staan in de andere documenten; dit is het overzicht met acceptatiecriteria.

| Fase | Wat | Status | Waar uitgewerkt |
| --- | --- | --- | --- |
| 1 Strategie & onderzoek | Doel, doelgroep, positionering, lokale concurrenten | Klaar (op basis van openbare bronnen) | `PRD.md`, `CONTENT.md` |
| 2 Planning | Sitemap, features, contentplan | Klaar; inhoud nog niet door Royal bevestigd | `CONTENT.md`, `PRD.md` |
| 3 UX | Routes, navigatie, wireframes, bruikbaarheidstest | Navigatie en homepage vastgelegd; test volgt | `PRD.md`, `DESIGN_SYSTEM.md` |
| 4 UI & design system | Tokens, componenten, lopende balk, header | Opgezet; kleuren nog te meten uit logo | `DESIGN_SYSTEM.md` |
| 5 Architectuur | Stack, datamodel, integraties | Besloten (Next.js, statisch gegenereerd) | `ARCHITECTURE.md` |
| 6 Ontwikkeling | Bouwen | **Volgende stap** | `TASKS.md` |
| 7 Beveiliging & privacy | Maatregelen passend bij statische site | Gepland | `ARCHITECTURE.md` |
| 8 SEO, toegankelijkheid, performance | Lokale SEO, WCAG 2.2 AA, budgetten | Gepland | `QUALITY.md` |
| 9 Testen | Apparaten, browsers, functioneel, afwijkend | Gepland | `QUALITY.md` |
| 10 Deployment & lancering | Omgevingen, checklist, livegang | Gepland | `OPERATIONS.md` |
| 11 Monitoring & analyse | Uptime, events, resultaten | Gepland | `OPERATIONS.md` |
| 12 Verbetering & onderhoud | Reviews opbouwen, onderhoud, uitbreiden | Gepland | `OPERATIONS.md` |

De fasen zijn geen losse blokken: beveiliging, toegankelijkheid, SEO en performance lopen mee met ontwerp en bouw. Alleen lanceren vereist dat alle vrijgavepunten zijn opgelost; optionele onderdelen (reviews, cadeaubon, Fresha-knop) blokkeren de lancering niet als ze volledig worden weggelaten.

## Acceptatie per fase
- **1–2:** helder afgebakende eerste versie; bedrijfsgegevens, aanbod en contact door Royal gecontroleerd.
- **3:** bezoekers begrijpen aanbod en aanvraagstatus; geen verplichte registratie.
- **4:** home én één behandelpagina overtuigen op mobiel en desktop vóór de rest wordt uitgewerkt.
- **5:** één bron voor bedrijfsgegevens en behandeldata.
- **6:** alle scopepagina's werken lokaal; geen lorem ipsum, demoreviews, placeholderprijzen of verzonnen gegevens in productie.
- **7:** geen open kritieke bevindingen; privacytekst sluit aan bij de gebruikte diensten.
- **8:** indexeerbare productie, toegankelijke kritieke routes, gemeten mobiele prestaties.
- **9:** geen gebroken hoofdroutes, geen kritieke toegankelijkheidsproblemen, geen valse boekingsbevestiging; restpunten met ernst, eigenaar en besluit.
- **10:** site werkt op het echte domein en Royal kan aanvragen ontvangen en opvolgen.
- **11:** eigenaar begrijpt wat de cijfers wel en niet zeggen; alleen noodzakelijke metingen.
- **12:** onderhoudsafspraken, eigenaar en herstelprocedure vastgelegd.

## Genomen besluiten
| Onderwerp | Besluit |
| --- | --- |
| Kleuren | Logokleuren: donkergroen, goud, warme crème (niet de eerdere aubergine-richting) |
| Aanbod | Massage, gezicht, haar, handen & voeten uit Facebooktitels; pedicure en microneedling alleen "te bevestigen" |
| Boeken | WhatsApp primair; Fresha-knop alleen via schakelaar |
| Stack | Next.js (statisch gegenereerd) + Tailwind op Vercel; past bij jouw standaardstack en bij 21st/React-tools |
| Cadeaubon | Voorwaardelijk (poster gezien in Facebookalbum) |
| Navigatie | Lopende balk bovenaan; header met logo links en dropdownmenu rechts (wens van Giorgio) |
| Prijzen | Gemarkeerde placeholders tot Royal de echte lijst levert |

## Weggelaten uit de algemene roadmap en waarom
Vercel/Stripe/Linear/Supabase als designvoorbeelden (niet relevant voor een salon) · login, accounts, dashboards, database, eigen API (niet nodig) · blog, documentatie, helpcenter, zoekfunctie · contactformulier (WhatsApp/telefoon/e-mail volstaan) · CSRF, SQL-injectie, rate limiting, uploads, threat model (geen betreffende functionaliteit) · cookiebanner (cookieloze meting; heroverwegen bij nieuwe diensten) · grote unit/e2e-suite · aparte stagingomgeving (preview volstaat) · A/B-tests, schaling, caching-strategie · overige documenten uit de lijst (DATABASE, API, SECURITY, PRIVACY, THREAT_MODEL, CHANGELOG, USER_FLOWS, WIREFRAMES, COMPONENTS, RESPONSIVE, TESTING, MONITORING, DEPLOYMENT, ENVIRONMENTS).

## Open bedrijfsfeiten
Actuele behandelingen, prijzen en duren · openingstijden · WhatsApp-nummer · of Fresha-cadeaubonnen/betaalgateways bruikbaar zijn · lokale privacywetgeving · Google-beoordeling van Royal · tekst op de posters in het Facebookalbum.
