# DESIGN_SYSTEM

## Visuele richting
Warm, rustig, verzorgd, persoonlijk. Donkergroen met goud en warme crème, zoals logo en banner. Goud is accent, geen vlakvulling. Geen drukke carrousels, geen autoplay-video, geen overal goudkleurige tekst.

Het logo (aangeleverd): goudkleurig monogram "RW" met sierlijke lijn, lotusbloem en tekstboog "ROYAL WELLNESS LOUNGE" op effen donkergroen. Toon het logo proportioneel; maak geen nieuw logo. Bron: `assets/brand/`.

De banner (aangeleverd): groene compositie met dunne gouden rand, bovenaan "WE MAKE A DIFFERENT YOU", links een medewerkster tijdens een gezichtsbehandeling, midden het logo voor een tuin met paviljoen, rechts een behandeltafel met lotus. Kleuren lopen van diep groen naar zachter groen met warme crème in de beelden. Dit is de stijlreferentie voor de hero. De ingebakken tekst schaalt slecht naar mobiel: bouw de hero met echte HTML-tekst en losse beelden.

## Tokens
| Token | Waarde | Toepassing |
| --- | --- | --- |
| `brand-green` | `#3A4932` | Gemeten uit logobestand eerder; header, lopende balk, knoppen, footer |
| `green-soft` | te meten uit banner | Verloop in hero |
| `gold-logo` | te meten uit logobestand (helder geelgoud, feller dan `gold-accent`) | Alleen logo en grote koppen op groen |
| `gold-accent` | `#B49762` | Subtiel UI-accent: lijnen, iconen, kaders |
| `background` | `#F7F3EB` | Warme lichte achtergrond |
| `surface` | `#EEE7DB` | Kaarten, afwisselende secties |
| `cream-warm` | te meten uit banner (behandeltafel) | Eventueel accentvlak |
| `text` | `#252925` | Lopende tekst |
| `border` | `#D8D0C2` | Decoratieve scheidingen |

Exacte waarden worden gemeten zodra de bronbestanden in `assets/brand/` staan; tot dan zijn "te meten"-tokens niet definitief.

Contrast (eigen schatting, meet na): ivoor op `brand-green` ruim boven 4,5:1; `gold-accent` op groen circa 3,5:1 (alleen grote tekst/decoratie); `gold-accent` op crème circa 2,5:1 (nooit voor tekst). Donkere tekst op lichte vlakken, ivoor op groen.

## Typografie
Cormorant Garamond voor grote koppen, Inter voor tekst en knoppen, met fallbacks; fontlicenties controleren en zelf hosten (subset, `font-display: swap`). Body 16–18 px, regelhoogte circa 1,6, klein minimaal 14 px, H1 36–64 px. Geen lange alinea's in de sierletter.

## Spacing en vorm
Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96 px. Hoekradius 8 px (knoppen), 12 px (kaarten). Minimale schaduwen. Maximale breedte 1200 px, tekstkolom circa 65 tekens, marges 20 px mobiel / 32–48 px desktop, sectieruimte 48–64 px mobiel / 80–96 px desktop. Aanraakdoelen minimaal 44 × 44 px.

## Onderdeel 1 — Lopende balk (announcement bar)
Allereerste element bovenaan elke pagina.
- Inhoud (config, niet hard gecodeerd): "Welkom in your Royal Wellness Lounge" gevolgd door de actie "Boek je afspraak". Tekst staat zoals aangeleverd; of dit "jouw" moet zijn is nog te bevestigen.
- "Boek je afspraak" opent WhatsApp met voorgevuld bericht (nooit automatisch verzonden). Staat de Fresha-schakelaar aan, dan mag dit later naar boekingsoptie veranderen.
- Stijl: `brand-green` achtergrond, ivoor tekst, goud (`gold-accent`) als sierscheiding (bijv. kleine lotus/ruit) tussen herhalingen, actie als pil met ivoor rand. Hoogte circa 40 px.
- Beweging: tekst loopt rustig van rechts naar links (CSS `translateX`, geen JavaScript nodig), herhaald voor een naadloze lus. Pauzeert bij hover en toetsenbordfocus.
- `prefers-reduced-motion`: geen animatie, statische tekst met actie.
- Toegankelijkheid: de tekst staat één keer in de toegankelijke boom; herhalingen `aria-hidden`; de actie is één focusbare link; geen essentiële info alleen hier.
- Scrolt mee weg (niet sticky); de header daaronder wel.

## Onderdeel 2 — Header
- Links het logo (hoogte circa 56 px desktop, 44 px mobiel; klik = home; toegankelijke naam "Royal Wellness Lounge, naar home").
- Rechts de navigatie met dropdowns. Voorstel (te bevestigen): **Behandelingen** ▾ (Gezicht, Massage & lichaam, Haar, Handen & voeten, Alle behandelingen), **Prijzen** (directe link), **Over ons** ▾ (Ons verhaal, Team), **Adres & contact** ▾ (Adres en route, Openingstijden, WhatsApp). Menu-items worden uit config gegenereerd; categorieën zonder bevestigde behandelingen verschijnen niet.
- Optioneel een knop "Afspraak aanvragen" naast het menu.
- Stijl: `brand-green` achtergrond, ivoor tekst, goud accent bij hover/actief. Header blijft sticky bij scrollen.
- Dropdowns: werken met klik/Enter/Spatie (niet alleen hover); knop met `aria-expanded` en `aria-controls`; Escape sluit en geeft focus terug; pijltjestoetsen binnen het menu; sluit bij klik buiten.
- Mobiel: logo links, duidelijke menuknop rechts; overlay met accordeons voor de dropdowns; focus gevangen in het overlay en hersteld bij sluiten.
- Onderaan mobiel een vaste actiebalk (Afspraak via WhatsApp + Bel) die tekst, cookiekeuze en focus niet bedekt.

## Hero (homepage)
Stijl van de banner: groen met dunne gouden rand en "WE MAKE A DIFFERENT YOU" als sierregel, echte HTML-tekst, losse beelden (medewerkster, behandeltafel, tuin) zodra de bronbestanden er zijn. Hoofdkop (concept): "Een moment van rust. Aandacht voor jou." Twee acties: "Bekijk behandelingen" en "Boek je afspraak". Mobiel: stilstaande foto, eerste beeld niet lazy loaden.

## Componenten
AnnouncementBar, SiteHeader, DropdownNav, MobileNavigation, MobileActionBar, SiteFooter, PrimaryButton, SecondaryLink, SectionHeading, TreatmentCard, TreatmentDetails, ContactActions, FAQ (native `details`/`summary`), Breadcrumbs, GiftCardBanner (voorwaardelijk), ReviewCard (alleen met echte brondata).
- TreatmentCard toont op previews een label "voorbeeldprijs" bij placeholder- of historische prijzen. Een ontbrekende prijs wordt nooit als 0 getoond.
- Decoratieve beelden: lege alt; inhoudelijke beelden: relevante beschrijving.
- Geen dashboard-, login-, checkout- of tabelcomponenten.

## Templates
Home, behandeloverzicht, behandeldetail, inhoudspagina (over ons / privacy / cadeaubon), contact. 404 hergebruikt header en footer.

## Interactie
Zichtbare hover-, focus- en actieve staat (focusring met voldoende contrast). Animaties 150–250 ms, uit bij `prefers-reduced-motion`. Inhoud blijft zichtbaar als scripts falen. Gezichten en logo niet afsnijden.

## Fotostijl
Warm licht, echte ruimtes, handen en texturen, medewerkers herkenbaar. Geen generieke stockfoto's.

## Acceptatie
Home én één behandelpagina zijn op mobiel en desktop visueel goed vóór de overige pagina's worden uitgewerkt.
