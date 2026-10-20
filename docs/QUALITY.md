# QUALITY — SEO, toegankelijkheid, performance en tests

## SEO
- Unieke titel en beschrijving per pagina, één hoofdkop, logische tussenkoppen, leesbare slugs, canonical op het definitieve domein, XML-sitemap, robots. Voorbeeldtitel: "Royal Wellness Lounge | Wellness & haarverzorging". Plaatsnaam pas na verificatie.
- Eigen inhoud per behandelpagina; geen gekopieerde zoekwoordpagina's.
- Structured data (alleen bevestigde feiten): `HealthAndBeautyBusiness`/`DaySpa` of `BeautySalon` met naam, adres, telefoon, e-mail, openingstijden (zodra bekend), `sameAs` (Facebook, Instagram na controle); per behandeling `Service` met prijs in SRD zodra `verified`; `FAQPage` op FAQ's. Geen zelfgeschreven `aggregateRating`.
- Google Bedrijfsprofiel: eerst controleren of er al een vermelding bestaat (geen duplicaat); Royal beheert de toegang; categorieën, diensten met bevestigde prijzen, foto's, websitelink, berichten, reageren op reviews. Naam, adres, telefoon identiek op site, Google, Facebook en eventueel Fresha.
- Search Console koppelen en sitemap indienen na livegang. Social previewbeeld uit goedgekeurd materiaal.

## Toegankelijkheid (WCAG 2.2 AA als doel)
Semantische HTML, logische kopvolgorde, skiplink, toetsenbordbediening (ook dropdowns en mobiel menu), zichtbare focus, alt-teksten, zoom tot 200%, `prefers-reduced-motion` (lopende balk statisch). Contrast 4,5:1 voor gewone tekst, 3:1 voor grote tekst en bedieningselementen. Geen informatie alleen met kleur. Logo met toegankelijke naam. Test menu en FAQ met toetsenbord en een schermlezer. Automatische scans bewijzen geen volledige conformiteit.

## Performance
Responsive AVIF/WebP, vaste beeldafmetingen, lazy loading onder de vouw (niet het openingsbeeld), weinig fontgewichten en JavaScript, embeds pas na klik. Geen grote PNG-banner als mobiele hero. Werkbudgetten (voorstel, geen metingen): openingsbeeld circa 200–350 kB, eerste lading onder 1 MB, eigen JavaScript (Next.js-basis inbegrepen) onder circa 120 kB gecomprimeerd, te bevestigen met een meting. Core Web Vitals-doelen: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (75e percentiel waar velddata bestaat; een nieuwe kleine site heeft die mogelijk nog niet). Voor livegang labtests op mobiel en trage verbinding.

## Testen
- **Apparaten:** 320/360/390 px, circa 768 px, 1280/1440 px, 200% zoom; echte Android (middenklasse) en iPhone; Chrome, Firefox, Edge, Safari. Noteer wat niet getest kon worden.
- **Functioneel:** interne links, WhatsApp opent juist nummer met juiste behandeling (niets automatisch verzonden), telefoon/mailto/route, menu en dropdowns met toetsenbord en touch, FAQ, kruimelpad, mobiele actiebalk, echte 404, geen placeholder- of conceptgegevens in productie (buildcontrole), Fresha-knop en cadeaubon alleen bij ingeschakelde schakelaar.
- **Afwijkend:** lange behandelnamen, geen reviews, ontbrekende optionele velden, trage verbinding, geblokkeerde scripts, geen WhatsApp-app, JavaScript uit. Telefoonnummer blijft altijd leesbaar; geen nep-succesmelding.
- **Automatisch:** build- en typecontrole, interne linkcontrole, beperkte toegankelijkheidsscan, Lighthouse, controle structured data, kleine end-to-end-smoketest (navigatie, behandeldetail, juiste WhatsApp-URL). Geen grote unit-testsuite.
- **Gebruikerstest:** 3–5 mensen op hun eigen telefoon: behandeling vinden, prijs/duur vinden, aanvraag starten (niet versturen), route vinden. Vraag: "Is je afspraak nu bevestigd?" Goed antwoord na een WhatsApp-klik: nee.

## Vrijgavechecklist
- [ ] Royal heeft behandelingen, prijzen, duur en teksten gecontroleerd; geen placeholder- of historische prijs meer
- [ ] Nummers (bellen en WhatsApp), e-mail, adres, kaartpin en plaatsnaam bevestigd
- [ ] Openingstijden bevestigd of bewust niet gepubliceerd
- [ ] Cadeaubon bevestigd of pagina en banner weggelaten
- [ ] Logo, foto's en reviews mogen gebruikt worden
- [ ] Geen demogegevens, oude actieprijzen of ontwikkelnotities zichtbaar
- [ ] Mobiel, desktop, toetsenbord en kritieke browsers gecontroleerd
- [ ] WhatsApp-, telefoon-, mail- en routelinks gecontroleerd zonder berichten te versturen
- [ ] Privacytekst, externe diensten en metingen stemmen overeen
- [ ] Metadata, sitemap, canonical, structured data, 404 en robots gecontroleerd
- [ ] Snelheid gemeten; beeldformaten en fontgedrag gecontroleerd
- [ ] Accounts beveiligd; e-mail werkt na DNS-wijziging (testmail)
- [ ] Vorige release en inhoudsback-up beschikbaar; rollback beschreven
- [ ] Domein en HTTPS werken; preview niet als productie geïndexeerd
- [ ] Preview door opdrachtgever/eigenaresse vrijgegeven
