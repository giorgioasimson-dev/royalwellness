# TASKS

Laatst bijgewerkt: 20 oktober 2026

## Eerst: design-tools installeren en stack kiezen
- [x] Stack gekozen: Next.js (statisch gegenereerd) + Tailwind op Vercel.
- [x] Design-tools geïnstalleerd in de projectmap (20 oktober 2026): `design-taste-frontend`, Web Design Guidelines (lokale kopie), Playwright CLI. Zie `docs/DESIGN_TOOLS.md`.
- [ ] 21st MCP: pas na eigen account en API-sleutel (sleutel nooit in dit project).
- [ ] Optioneel: `docs/DESIGN_SYSTEM.md` omzetten naar een eigen `DESIGN.md` voor Royal.

## Gebouwd (preview, 20 oktober 2026)
Ontwerprichting: "one motif" (Taste Skill), het lotusblad uit het logo.
- [x] Next.js-project (statische export), tokens, lettertypes.
- [x] Lopende balk, sticky header met dropdowns, mobiel menu en actiebalk.
- [x] Hero in bannerstijl (fotoplek gemarkeerd), overige homepagesecties.
- [x] Behandelpagina's (9), behandelingen, prijzen, over ons, contact, 404.
- [x] Controles: `npm run build` controleert links; in productie (`SITE_ENV=production` of Vercel-productie) faalt de build bij voorbeeldprijzen en placeholders.
- [x] Beveiligingsheaders in `vercel.json` (CSP lokaal getest); structured data alleen met bevestigde feiten.

## Nog te doen (code)
- [x] Repo op privé gezet (20 okt 2026).
- [ ] Pushen naar GitHub (eerste push door Giorgio; `git push -u origin main`).
- [x] Foto's verwerkt (20 okt 2026): hero-slideshow (Royal1-3), eigenaresse, behandelfoto's. Script: `scripts/process-photos.sh <map>`.
- [ ] Optioneel: WebP/AVIF (vraagt een extra pakket, bv. sharp; nu JPEG via sips).
- [ ] Foto's van het team en van de overige behandelingen.
- [ ] Royal1, Royal Banner en Royal lash lift dragen een ander logo (boeddha): herkomst en gebruiksrecht bevestigen.
- [ ] Domein bevestigen → `siteUrl` in `src/config/site.ts`, daarna sitemap, canonical en robots.txt.
- [ ] Privacypagina, zodra vastligt welke diensten worden gebruikt.
- [ ] Headerlogo kleiner maken (nu PNG 60 kB) en favicon uit het originele vectorlogo.
- [ ] Testen op echte telefoons, Safari/Firefox, schermlezer, Lighthouse.

## Wat Royal / Giorgio nog moet aanleveren
**Nodig om de homepage te starten**
- [x] Logo als SVG of PNG met transparante achtergrond in `assets/brand/` (gedaan 20 okt: `rw-logo-gold-transparent.png`, `rw-logo-gold.svg`, `rw-logo-on-green.svg`; SVG is automatisch getraceerd, vraag Royal nog om het originele vectorbestand).
- [ ] Bronbeelden van de banner los (medewerkster, behandeltafel, tuin) in `assets/brand/`.
- [x] WhatsApp-nummer voor "Boek je afspraak": +597 754-7357 (bevestigd door Gio) → `https://wa.me/5977547357?text=...`
- [x] Definitieve tekst van de lopende balk: "Welcome in your Royal Wellness Lounge" ("your" in goud) + knop "Boek je afspraak" (bevestigd door Gio, 20 oktober 2026).
- [ ] Kloppen de menu-items: Behandelingen, Prijzen, Over ons, Adres (naast Contact)?

**Nodig vóór livegang (placeholders vervangen)**
- [ ] Actuele lijst behandelingen met prijs in SRD en duur; welke niet meer worden aangeboden; bestaan pedicure en microneedling nog?
- [ ] Openingstijden, parkeren, betaalmethoden, annuleringsbeleid, hygiënebeleid, contra-indicaties huidbehandelingen.
- [ ] Adres bevestigen (Commissaris Weythingweg 565A) en plaatsnaam (Paramaribo of Wanica) plus exacte kaartpin.
- [ ] E-mail info@royalwellnesslounge.com actief?
- [ ] Over ons: verhaal van de eigenaresse, teamnamen, specialisaties, wat gepubliceerd mag worden.
- [ ] Foto's van ruimtes, team en behandelingen met gebruiksrechten.
- [ ] Cadeaubon: bestaat die, bedragen, geldigheid, bestellen, betalen.
- [ ] Fresha: nog actief en wie beheert het? Links per dienst.
- [ ] Reviews met toestemming voor voornaam; toegang tot Google Bedrijfsprofiel, Facebook, Instagram.
- [ ] Verkoopt Royal haar-/huidproducten (merken)?
- [ ] Domein royalwellnesslounge.com: live? wie beheert DNS en e-mail? (e-mailrecords nooit wijzigen)
- [ ] Wil Royal de diaspora in Nederland bereiken (cadeaubon in EUR)?

## Daarna
Zie `docs/ROADMAP.md` fase 6 t/m 12.
