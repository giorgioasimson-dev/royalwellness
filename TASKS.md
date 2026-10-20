# TASKS

Laatst bijgewerkt: 20 oktober 2026

## Eerst: design-tools installeren en stack kiezen
- [x] Stack gekozen: Next.js (statisch gegenereerd) + Tailwind op Vercel.
- [x] Design-tools geïnstalleerd in de projectmap (20 oktober 2026): `design-taste-frontend`, Web Design Guidelines (lokale kopie), Playwright CLI. Zie `docs/DESIGN_TOOLS.md`.
- [ ] 21st MCP: pas na eigen account en API-sleutel (sleutel nooit in dit project).
- [ ] Optioneel: `docs/DESIGN_SYSTEM.md` omzetten naar een eigen `DESIGN.md` voor Royal.

## Nu: de homepage bouwen
Volgorde (zie `docs/DESIGN_SYSTEM.md` voor details):
1. Project initialiseren (Next.js + TypeScript + Tailwind) en tokens instellen.
2. Lopende balk bovenaan: "Welkom in your Royal Wellness Lounge" + link "Boek je afspraak" (WhatsApp).
3. Header: logo links, navigatie rechts met dropdowns (Behandelingen, Prijzen, Over ons, Adres/Contact).
4. Hero in de stijl van de banner (groen, goud kader, "We make a different you"), echte HTML-tekst.
5. Overige homepagesecties met gemarkeerde placeholders.
6. Representatieve behandelpagina, daarna de rest.

## Wat Royal / Giorgio nog moet aanleveren
**Nodig om de homepage te starten**
- [x] Logo als SVG of PNG met transparante achtergrond in `assets/brand/` (gedaan 20 okt: `rw-logo-gold-transparent.png`, `rw-logo-gold.svg`, `rw-logo-on-green.svg`; SVG is automatisch getraceerd, vraag Royal nog om het originele vectorbestand).
- [ ] Bronbeelden van de banner los (medewerkster, behandeltafel, tuin) in `assets/brand/`.
- [x] WhatsApp-nummer voor "Boek je afspraak": +597 754-7357 (bevestigd door Gio) → `https://wa.me/5977547357?text=...`
- [x] Definitieve tekst van de lopende balk: "Welkom in your Royal Wellness Lounge" + knop "Boek je afspraak" (bevestigd door Gio, 20 oktober 2026; "your" is bewust).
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
