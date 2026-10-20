import Link from "next/link";
import { Photo, petalFrame } from "@/components/Photo";
import { ExampleTag, SectionTitle } from "@/components/ui";
import {
  categories,
  formatPrice,
  isExampleValue,
  isProduction,
  publishedTreatments,
  type Treatment,
} from "@/content/treatments";
import { whatsappUrl } from "@/lib/links";

export function PreviewNotice({ className = "" }: { className?: string }) {
  if (isProduction) return null;
  return (
    <p className={`max-w-[46ch] text-[16px] ${className}`}>
      Dit is een voorbeeldversie. Prijzen en duur zijn voorbeelden tot Royal ze bevestigt; vraag de
      actuele prijs via WhatsApp.
    </p>
  );
}

export function TreatmentFacts({ item }: { item: Treatment }) {
  const price = formatPrice(item);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px]">
      {item.durationMinutes !== null && <span>{item.durationMinutes} min</span>}
      {item.priceMode === "unconfirmed" ? (
        <ExampleTag>prijs en duur volgen</ExampleTag>
      ) : price && isExampleValue(item.priceStatus) ? (
        <ExampleTag />
      ) : (
        isExampleValue(item.durationStatus) && <ExampleTag>voorbeeldduur</ExampleTag>
      )}
    </div>
  );
}

export const treatmentMessage = (name: string) =>
  `Hallo Royal Wellness Lounge, ik wil graag een afspraak maken voor: ${name}.`;

// Blueprint "Two-column menu, photo bullets": per categorie een kop met aantal, items in twee kolommen,
// links van elk item een lotusblad met de foto van de behandeling (decoratief: alt="", de naam staat ernaast).
// variant "home": sectie met eigen h2. variant "page": de pagina heeft al een h1, categorieën zijn h2.
export function TreatmentList({ variant = "home" }: { variant?: "home" | "page" }) {
  const groups = categories
    .map((c) => ({ ...c, items: publishedTreatments.filter((t) => t.category === c.id) }))
    .filter((g) => g.items.length > 0); // categorie zonder behandelingen verschijnt niet

  const GroupHeading = variant === "home" ? "h3" : "h2";
  const ItemHeading = variant === "home" ? "h4" : "h3";

  return (
    <section
      aria-labelledby={variant === "home" ? "behandelingen-title" : undefined}
      aria-label={variant === "page" ? "Alle behandelingen" : undefined}
      className={`container-page pb-[clamp(96px,12vw,200px)] ${variant === "page" ? "pt-4" : ""}`}
    >
      {variant === "home" && (
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle id="behandelingen-title" className="text-brand-green">
            Behandelingen
          </SectionTitle>
          <PreviewNotice />
        </div>
      )}

      {groups.map((group) => (
        <div key={group.id} id={group.id} className="reveal mt-[clamp(56px,7vw,96px)]">
          <div className="flex items-baseline justify-between gap-4 bg-surface px-5 py-4 lg:px-6">
            <GroupHeading className="font-display text-[clamp(28px,2.5vw,36px)] leading-none font-medium text-brand-green">
              {group.name}
            </GroupHeading>
            <span className="shrink-0 text-[16px] whitespace-nowrap tabular-nums">
              {group.items.length} {group.items.length === 1 ? "behandeling" : "behandelingen"}
            </span>
          </div>

          <ul className="mt-8 grid gap-x-16 gap-y-9 lg:grid-cols-2">
            {group.items.map((item) => {
              const price = formatPrice(item);
              return (
                <li key={item.id} className="flex gap-5 lg:gap-6">
                  {item.image ? (
                    <Photo
                      photo={{ ...item.image, alt: "" }}
                      sizes="(min-width: 1024px) 128px, 96px"
                      className="h-24 w-24 shrink-0 lg:h-32 lg:w-32"
                      style={petalFrame}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-24 w-24 shrink-0 bg-surface lg:h-32 lg:w-32"
                      style={petalFrame}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <ItemHeading className="min-w-0 text-[17px] leading-snug font-semibold [overflow-wrap:anywhere]">
                        <Link
                          href={`/behandelingen/${item.slug}/`}
                          className="underline-offset-[5px] transition-colors duration-200 hover:text-brand-green hover:underline"
                        >
                          {item.name}
                        </Link>
                      </ItemHeading>
                      {price && <span className="shrink-0 text-[17px] tabular-nums">{price}</span>}
                    </div>
                    <TreatmentFacts item={item} />
                    {item.shortDescription ? (
                      <p className="mt-2 text-[16px] text-text/75">{item.shortDescription}</p>
                    ) : (
                      !isProduction && <p className="mt-2 text-[16px] text-text/75">Omschrijving volgt.</p>
                    )}
                    <a
                      href={whatsappUrl(treatmentMessage(item.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center gap-2 text-[16px] font-medium text-brand-green underline decoration-gold-accent decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-text"
                    >
                      Vraag aan via WhatsApp
                      <span className="sr-only"> ({item.name})</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
