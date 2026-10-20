# DESIGN_TOOLS — design-skills en tools voor een "fancy" site

Status (20 oktober 2026): **geïnstalleerd op projectniveau** door Claude Code: `design-taste-frontend`, `web-design-guidelines` (vaste lokale kopie) en Playwright CLI (globaal, met de skill in de projectmap). De skills staan in `.claude/skills/`, de bronnen en hashes van de `skills`-installaties in `skills-lock.json`. Niet geïnstalleerd: 21st MCP (wacht op eigen account en API-sleutel), `image-to-code-skill` en awesome-design-md.

## Installeren (in de terminal van VS Code, in deze projectmap)

### 1. Taste Skill (Taste Skill, MIT)
```
npx skills add Leonxlnx/taste-skill
```
Geïnstalleerd met `npx skills add Leonxlnx/taste-skill -a claude-code -s design-taste-frontend -y` (niet-interactief, alleen Claude Code). Skills zijn tekstbestanden (`SKILL.md`) die je agent leest vóór hij UI maakt.

**De repository bevat nu nog maar één skill: `design-taste-frontend` (tasteskill v2).** `soft-skill`, `output-skill`, `image-to-code-skill` en de andere skills uit de oude lijst van 13 bestaan er niet meer (gecontroleerd op 20 oktober 2026, ook met `--full-depth`).

Wat de skill doet: een script (`draw.mjs`) deelt drie ontwerprichtingen, je kiest er één; strenge huisregels (geen gradients, schaduwen, eyebrows, icoonkaarten); minstens 4 echte foto's en 8 bewegende elementen; controle in een echte browser (`inspect.mjs`, Node 22+ en Chrome) en een kijk-en-verbeterronde op screenshots. De scripts installeren niets; `assets.mjs` zoekt via internet beelden in open collecties (Openverse, Wikimedia, musea).

Afspraken voor Royal (`AGENTS.md` gaat altijd voor):
- Draai `draw.mjs` met `--keep palette,type`, zodat de merkkleuren en lettertypes blijven.
- Leg de drie richtingen eerst voor aan Giorgio; die kiest. Warm en rustig, goud alleen als accent.
- Foto's: alleen beeld van Royal zelf (de banner, later eigen foto's). Geen beelden uit Wikimedia, Openverse of andere open collecties op de site.
- Voorbeeldprijzen alleen met de `placeholder`-markering; boeken via WhatsApp, niet via een `mailto:`-knop.

### 2. Vercel Web Design Guidelines
```
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```
Controle van UI-code tegen richtlijnen voor toegankelijkheid en interface. Het origineel haalt bij elke review de richtlijnen van internet op en volgt de instructies daarin. **Voor Royal is dat uitgezet:** de richtlijnen zijn op 20 oktober 2026 één keer opgehaald, gelezen (alleen UI-regels, geen commando's of installatie-instructies) en als vaste kopie opgeslagen in `.claude/skills/web-design-guidelines/guidelines.md`, met bron, datum en SHA-256 bovenaan. `SKILL.md` leest alleen die kopie.
- Niet `npx skills update` draaien: dat kan de aangepaste `SKILL.md` overschrijven met de online versie.
- Enkele regels passen niet bij een Nederlandstalige site (Title Case, Engelse aanhalingstekens). Daar gaan de Nederlandse conventies en `AGENTS.md` voor; dat staat ook in `SKILL.md`.

### 3. 21st MCP (componentenbibliotheek en UI-generatie)
```
npx @21st-dev/cli@latest init --client claude
```
(Of `--client vscode` / `--client codex`.) Vereist een **eigen account en API-sleutel** van https://21st.dev/mcp. Oude Magic-sleutels werken niet meer. Let op:
- De sleutel is een geheim: nooit in Git of in dit project zetten.
- Het levert React/Tailwind-componenten. Dat past bij Next.js (jouw standaardstack); met Astro heb je React-eilanden nodig.
- De README noemt betaalde code-ophaling: controleer wat gratis is en wat geld kost voordat je het gebruikt.
- Je opdrachten gaan naar de servers van 21st.dev. Zet er geen klantgegevens in.

### 4. Playwright CLI (screenshots en tests, Microsoft, Apache-2.0)
```
npm install -g @playwright/cli@latest
playwright-cli install --skills
```
Nodig: Node 18 of nieuwer. Draai de tweede regel in de projectmap, zodat de skill daar komt. Geïnstalleerd: versie 0.1.22; gebruikt de aanwezige Google Chrome (er is geen browser gedownload). Uitvoer komt in `.playwright-cli/` en kan inloggegevens bevatten: die map hoort in `.gitignore`. Handig voor mobiele screenshots (`--device="iPhone 15"`, `resize`), het testen van de dropdowns met het toetsenbord en visuele controle van de lopende balk.

### 5. Awesome Design (VoltAgent, MIT)
Geen installatie: een verzameling `DESIGN.md`-bestanden die de stijl van bekende merken beschrijven (Apple, Airbnb, Starbucks, Notion, enz.), via https://getdesign.md. Je kopieert er één naar de projectroot en je agent bouwt in die stijl.

**Voor Royal niet zomaar een merkbestand kopiëren.** Dat overschrijft de eigen identiteit (donkergroen, goud, warm crème, logo). Gebruik het alleen als inspiratie voor structuur en ritme, bijvoorbeeld Airbnb (foto-gedreven, warm), Apple (witruimte) of Starbucks (groen met warm crème), en neem geen merk-eigen kleuren, lettertypes of logo's over. Beter: zet `docs/DESIGN_SYSTEM.md` om naar een eigen `DESIGN.md` voor Royal (het Stitch-formaat), zodat agents dát lezen.

## Hoe ze samen werken
| Doel | Tool |
| --- | --- |
| Richting en smaak bepalen | Taste Skill (`design-taste-frontend`) |
| Kant-en-klare React-componenten | 21st MCP |
| Controle op toegankelijkheid en interface | Web Design Guidelines |
| Screenshots, apparaten, toetsenbordtests | Playwright CLI |
| Merk-eigen regels voor agents | eigen `DESIGN.md` voor Royal |

Gebruik niet alles tegelijk: meerdere stijlskills trekken je site naar verschillende richtingen. Begin met `design-taste-frontend`, en voeg de rest toe als je het nodig hebt.

## Fancy én bruikbaar: afspraken
Zie ook `AGENTS.md` (sectie "Design-skills"). Kort: het merk, de toegankelijkheid en de echtheid van gegevens gaan vóór wat een skill voorstelt.
- Beweging is welkom (reveal bij scrollen, vloeiende menu's, de lopende balk), maar respecteert `prefers-reduced-motion` en blokkeert nooit de inhoud.
- Animatiebibliotheken verhogen het JavaScript. Het budget in `docs/QUALITY.md` (circa 120 kB, Next.js-basis inbegrepen) is een werkdoel: ga er bewust boven als de site het waard is, maar blijf op LCP ≤ 2,5 s en INP ≤ 200 ms mikken en meet op een middenklasse Android.
- Eerst CSS en `IntersectionObserver`; pas een bibliotheek als het niet anders kan.
- Geen onnodig grote video's of beelden: het publiek zit vooral op mobiele data.
- Geen verzonnen reviews, cijfers of prijzen om de pagina "voller" te maken.

## Stackkeuze (besloten)
Next.js (statisch gegenereerd) + Tailwind op Vercel. Redenen: je standaardstack, en 21st, React-componenten en animatiebibliotheken sluiten er direct op aan.

## Aanbevolen set voor Royal
Geïnstalleerd: Taste Skill (`design-taste-frontend`), Playwright CLI en Web Design Guidelines (vaste lokale kopie). Later, als je een 21st-account hebt: 21st MCP. Niet: `image-to-code-skill` (bestaat niet meer in de Taste Skill-repository) en awesome-design-md (eigen `DESIGN.md` is beter).
