# AGENTS.md — werkregels voor Codex

Lees vóór elke wijziging: `docs/CONTENT.md`, `docs/DESIGN_SYSTEM.md` en `TASKS.md`. Bij architectuurvragen ook `docs/ARCHITECTURE.md`.

## Uitgangspunten
- Statische Nederlandstalige site; mobiel eerst. Geen database, login, eigen API, contactformulier of server-side logica.
- Logo en kleuren van Royal zijn leidend: donkergroen, goud, warme crème. Maak geen nieuw logo en wijzig de slogan "We make a different you" niet stilzwijgend.
- Kleine, betekenisvolle wijzigingen. Geen nieuwe dependencies zonder reden en melding.
- Rapporteer alleen wat je echt hebt getest. Een geslaagde build bewijst geen toegankelijkheid, visuele kwaliteit of werkende links.

## Bedrijfsfeiten
- Verzin nooit bedrijfsgegevens, tijden, reviews of prijzen. Onbekend = open laten of weglaten.
- Er is **geen** echte prijslijst. Alle prijzen en duren in de content zijn gemarkeerd als `placeholder` of `historical`.
- Elk behandelrecord heeft `priceStatus` (`verified` | `historical` | `placeholder`) en `durationStatus`.
- De productiebuild moet falen als een gepubliceerd record `placeholder`, `historical` of `unconfirmed` bevat.
- Op previews tonen placeholderprijzen een zichtbaar label "voorbeeldprijs".
- Alleen herleidbare reviews van echte klanten met toestemming. Geen reviewsterren, aantallen of `aggregateRating` verzinnen.
- Bedrijfsgegevens staan op één plek (`src/content/business`), nooit hard gecodeerd op pagina's.

## Voorwaardelijke onderdelen (config-schakelaars)
Cadeaubonpagina, Fresha-knop, reviewsectie en Engelse versie bestaan alleen als de bijbehorende schakelaar aan staat. Staat hij uit, dan is er geen knop, route of lege sectie.

## Privacy en veiligheid
- Geen trackers, advertentiepixels, session replay, automatisch geladen kaart- of socialembeds.
- Externe links met `rel="noopener noreferrer"`. WhatsApp-berichten worden vooraf ingevuld maar nooit automatisch verstuurd.
- Geen secrets in Git. Geen klantgegevens in analytics of repo.
- Verstuur of publiceer niets namens Royal en koop of installeer niets zonder vraag.

## Afronden van een taak
Zeg wat je hebt gewijzigd, wat je hebt getest en wat niet, en welke open bedrijfsfeiten nog nodig zijn.

## Design-skills (Taste Skill, Web Design Guidelines, 21st MCP, Playwright CLI)
Zie `docs/DESIGN_TOOLS.md`. Als een skill of tool in strijd is met deze regels, gelden deze regels:
- Merk gaat voor: donkergroen, goud, warm crème, het aangeleverde logo. Gebruik geen standaard paars/blauw AI-palet en kopieer geen kleuren, lettertypes of logo's van andere merken (ook niet uit awesome-design-md-bestanden).
- Een skill die "geen placeholders" eist, bedoelt code. De prijs-/duurplaceholders in `docs/CONTENT.md` zijn bewust en blijven gemarkeerd.
- Toegankelijkheid gaat voor effect: `prefers-reduced-motion`, toetsenbedienbare dropdowns, contrast, 44 px aanraakdoelen.
- Prestaties: werkbudgetten staan in `docs/QUALITY.md`. Een animatiebibliotheek mag alleen met reden en een meting op mobiel.
- Geen verzonnen reviews, cijfers, prijzen, logo's van klanten of bedrijfsgegevens om een sectie voller of "premium" te laten ogen.
- Kalm en warm past bij Royal. Vermijd drukke, agressieve, donkere "tech"-esthetiek.
- Geheimen (zoals een 21st-API-sleutel) nooit in de repo; de sleutel staat alleen in de lokale tooling van Giorgio.
- `image-to-code-skill` alleen in een omgeving met beeldgeneratie (Codex); gegenereerde referentiebeelden zijn ontwerp, geen echte foto's van Royal en mogen niet als zodanig worden gepubliceerd.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
