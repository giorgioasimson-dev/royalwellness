# OPERATIONS — lancering, monitoring, onderhoud, groei

## Omgevingen
Lokaal → afgeschermde preview voor beoordeling door Royal → productie. Preview met toegangsbeperking waar mogelijk; `noindex` is extra bescherming, geen beveiliging. Productie heeft eigen canonical-URL en indexering. Tests versturen geen echte klantberichten.

## Productie voorbereiden
Royal wordt eigenaar van domein en hostingaccount; Giorgio krijgt beheerrechten. Domeinbeschikbaarheid en kosten zijn niet onderzocht. Leg facturatie, herstelcontact, DNS en verantwoordelijke beheerder vast. HTTPS, definitief domein en www-redirect consistent. Bij DNS-wijzigingen e-mailrecords behouden.

## Livegang
1. Vrijgavechecklist uit `docs/QUALITY.md` doorlopen.
2. Goedgekeurde versie publiceren; live home, behandeldetail, contact, privacy, 404 en contactlinks opnieuw controleren.
3. Sitemap indienen via Search Console.
4. Website-URL toevoegen aan Google Bedrijfsprofiel, Facebook en Instagram (en Fresha indien in gebruik), met Royals akkoord.
5. Eerste werkdag controleren op fouten; bij ernstige fout vorige versie terugzetten.

Dit document autoriseert geen aankoop, accountovername of automatische publicatie.

## Monitoring
Gratis uptime-monitor met melding aan de beheerder; deploymentmeldingen; Search Console; kapotte links en uitval van contactbestemmingen. Geen eigen observability-dashboard.

**Events (cookieloze meting, bijv. Plausible, na beoordeling privacy-instellingen):** `treatment_view`, `whatsapp_click`, `phone_click`, `email_click`, `directions_click`, `giftcard_request_click` (indien live), `fresha_click` (indien live). Hooguit behandelings-id en knoppositie. Geen naam, telefoonnummer, berichttekst of klantgegevens.

**Resultaten:** contactklikken (intentie), door Royal geteld aantal ontvangen aanvragen en bevestigde afspraken, aantal en gemiddelde van reviews (Google, Fresha), terugkerende vragen. Meet eerst circa vier weken een uitgangssituatie. Een WhatsApp-klik is geen boeking.

## Verbeteren
Na de eerste maand: welke behandelingen roepen vragen op, waar haken bezoekers af. Eén kwestie tegelijk verbeteren. Bij weinig verkeer: korte gebruikerstests boven A/B-tests.

**Reviews opbouwen (los van de site):** Royal heeft nu 3 Facebook-reviews. Vraag na elke behandeling vriendelijk om een Google-review (korte link of QR-code in de lounge en in het bedankbericht). Is Fresha in gebruik: automatisch reviewverzoek aanzetten. Reageer op elke review. Een doel (bijv. 50 reviews met een hoge score binnen zes maanden) is een voorstel om af te stemmen, geen belofte.

## Onderhoud
| Moment | Werk | Eigenaar |
| --- | --- | --- |
| Bij wijziging | Prijzen, behandelingen, contact, tijden bijwerken (site, Google-profiel, eventueel Fresha tegelijk) | Royal levert, Giorgio verwerkt |
| Wekelijks, eerste maand | Bereikbaarheid en fouten | Giorgio |
| Maandelijks | Links, inhoud, updates, contactroute, reviewcijfers | Giorgio en Royal |
| Bij urgente kwetsbaarheid | Beoordelen, updaten, testen, uitrollen | Technisch beheerder |
| Per kwartaal | Mobiele ervaring, prestaties, herstelprocedure, `npm audit` | Giorgio |
| 2× per jaar | Fotovernieuwing | Royal en Giorgio |
| Vóór verlengingen | Domein/hosting en betaalgegevens | Royal |

Back-up: repository en originele goedgekeurde assets, met een tweede kopie buiten de enige werkcomputer. Documenteer het terugzetten van een eerdere release.

## Uitbreiden alleen bij aantoonbare behoefte
| Signaal | Uitbreiding | Voorwaarde |
| --- | --- | --- |
| Veel heen-en-weer over beschikbaarheid | Extern boekingssysteem of Fresha prominenter | Bestaande agenda, ondersteuning in Suriname, tijdzone `America/Paramaribo`, kosten |
| Regelmatig zelf wijzigen | CMS | Eenvoudige editor, rollen, preview, back-up, training |
| Veel vraag om cadeaus | Online bonbetaling en uitgifte | Lokale gateway, geldigheid, inwisseling vastgelegd |
| Engelstalige bezoekers of diaspora | Engelse versie, EUR-bon | Volledige vertaling, onderhoud, werkende betaalroute |
| Productverkoopvraag | Kleine shop (apart) | Voorraad, betaling, levering, service |
| Behoefte aan arrangementen | Arrangementenpagina | Pakketten met naam, prijs, voorwaarden bevestigd |

Geen accounts, abonnementen of eigen boekingsplatform.

## Tijdlijn (richtinggevend, circa 3–4 weken zodra foto's en prijslijst binnen zijn)
Week 1 intake en Google-profiel · week 2 ontwerp (home + behandelpagina) · week 3 pagina's en SEO · week 4 testen en livegang. Zonder echte prijslijst en foto's schuift livegang op; ontwerp en bouw gaan door met de gemarkeerde placeholders.
