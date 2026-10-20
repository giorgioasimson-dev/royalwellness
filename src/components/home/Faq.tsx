import type React from "react";
import { SectionTitle } from "@/components/ui";
import { isProduction } from "@/config/env";
import { business } from "@/content/business";

// Blueprint "Tabbed index cards": gestapelde kaarten met een tab, native <details name> (één tegelijk open).
// Alleen antwoorden die vaststaan; wat Royal nog moet aanleveren staat er eerlijk bij.
type Item = { tab: string; q: string; a: string; previewOnly?: boolean; placeholder?: boolean };

// previewOnly: alleen op previews. placeholder: blokkeert de productiebuild tot Royal het antwoord aanlevert.
const items: Item[] = [
  {
    tab: "Boeken",
    q: "Hoe maak ik een afspraak?",
    a: "Via WhatsApp. Kies een behandeling op deze pagina of tik op ‘Boek je afspraak’: er staat een bericht voor je klaar, dat je zelf verstuurt.",
  },
  {
    tab: "Bevestiging",
    q: "Staat mijn afspraak vast na mijn bericht?",
    a: "Nee, nog niet. Je afspraak staat pas vast als Royal je bericht beantwoordt en de afspraak bevestigt.",
  },
  {
    tab: "Prijzen",
    q: "Kloppen de prijzen op deze site?",
    a: "Nog niet: dit is een voorbeeldversie en de prijzen zijn voorbeelden. Vraag de actuele prijs via WhatsApp.",
    previewOnly: true,
  },
  {
    tab: "Adres",
    q: "Waar vind ik Royal Wellness Lounge?",
    a: `Aan de ${business.address.value}${business.city.value ? ` in ${business.city.value}` : ""}. Een routebeschrijving volgt.`,
    placeholder: true, // routebeschrijving en kaartpin nog aanleveren
  },
  {
    tab: "Tijden",
    q: "Wat zijn de openingstijden?",
    a: "De openingstijden volgen binnenkort. Tot die tijd kun je ze via WhatsApp vragen.",
    placeholder: true, // openingstijden nog aanleveren
  },
];

const tones = [
  "bg-surface text-text",
  "bg-[#e3dacb] text-text",
  "on-dark bg-green-soft text-ivory",
];

export function Faq() {
  const visible = items.filter((item) => !(item.previewOnly && isProduction));
  return (
    <section aria-labelledby="faq-title" className="container-page pb-[clamp(96px,12vw,200px)]">
      <div className="lg:mx-auto lg:max-w-[880px]">
        <SectionTitle id="faq-title" className="reveal text-brand-green">
          Veelgestelde vragen
        </SectionTitle>

        <div className="reveal mt-14">
          {visible.map((item, i) => (
            <details
              key={item.tab}
              name="faq"
              data-placeholder={item.placeholder ? "faq" : undefined}
              open={i === 0}
              className={`group relative mt-10 pb-10 ${tones[i % tones.length]}`}
              style={{ zIndex: i + 1, marginBottom: i < visible.length - 1 ? "-40px" : 0 }}
            >
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-4 px-5 pt-5 text-[20px] font-medium md:px-8 [&::-webkit-details-marker]:hidden">
                {/* De tab staat in de summary: van een gesloten <details> toont de browser alleen de summary. */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-10 left-[var(--tab-x)] flex h-10 w-[120px] items-center px-4 text-[16px] font-medium lg:left-[var(--tab-x-md)] lg:w-[200px] ${tones[i % tones.length]}`}
                  style={
                    {
                      "--tab-x": `${i * 48}px`,
                      "--tab-x-md": `${i * 150}px`,
                      borderRadius: "0 16px 0 0",
                    } as React.CSSProperties
                  }
                >
                  {item.tab}
                </span>
                {item.q}
                <svg
                  className="shrink-0 transition-transform duration-200 group-open:rotate-45"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                >
                  <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2" />
                </svg>
              </summary>
              <p className="max-w-[50ch] px-5 pt-3 text-[17px] md:px-8">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
