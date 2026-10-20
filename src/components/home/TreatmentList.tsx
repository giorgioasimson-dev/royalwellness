import { ExampleTag, SectionTitle } from "@/components/ui";
import {
  categories,
  formatPrice,
  isExampleValue,
  isProduction,
  publishedTreatments,
} from "@/content/treatments";
import { whatsappUrl } from "@/lib/links";

// Blueprint "Two-column menu, photo bullets": per categorie een kop met aantal, items in twee kolommen,
// links van elk item een lotusblad waar later een eigen foto van de behandeling in komt.
export function TreatmentList() {
  const groups = categories
    .map((c) => ({ ...c, items: publishedTreatments.filter((t) => t.category === c.id) }))
    .filter((g) => g.items.length > 0); // categorie zonder behandelingen verschijnt niet

  return (
    <section aria-labelledby="behandelingen-title" className="container-page pb-[clamp(96px,12vw,200px)]">
      <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle id="behandelingen-title" className="text-brand-green">
          Behandelingen
        </SectionTitle>
        {!isProduction && (
          <p className="max-w-[46ch] text-[16px]">
            Dit is een voorbeeldversie. Prijzen en duur zijn voorbeelden tot Royal ze bevestigt; vraag
            de actuele prijs via WhatsApp.
          </p>
        )}
      </div>

      {groups.map((group) => (
        <div key={group.id} id={group.id} className="reveal mt-[clamp(56px,7vw,96px)]">
          <div className="flex items-baseline justify-between gap-4 bg-surface px-5 py-4 lg:px-6">
            <h3 className="font-display text-[clamp(28px,2.5vw,36px)] leading-none font-medium text-brand-green">
              {group.name}
            </h3>
            <span className="shrink-0 text-[16px] whitespace-nowrap tabular-nums">
              {group.items.length} {group.items.length === 1 ? "behandeling" : "behandelingen"}
            </span>
          </div>

          <ul className="mt-8 grid gap-x-16 gap-y-9 lg:grid-cols-2">
            {group.items.map((item) => {
              const price = formatPrice(item);
              return (
                <li key={item.id} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    data-placeholder="foto"
                    className="mt-1 h-13 w-13 shrink-0 bg-surface lg:h-16 lg:w-16"
                    style={{ borderRadius: "0 50% 0 50%" }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-[17px] leading-snug font-semibold">{item.name}</h4>
                      {price && <span className="shrink-0 text-[17px] tabular-nums">{price}</span>}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px]">
                      {item.durationMinutes !== null && <span>{item.durationMinutes} min</span>}
                      {price && isExampleValue(item.priceStatus) ? (
                        <ExampleTag />
                      ) : (
                        isExampleValue(item.durationStatus) && <ExampleTag>voorbeeldduur</ExampleTag>
                      )}
                    </div>
                    <p className="mt-2 text-[16px] text-text/75">
                      {item.shortDescription ?? "Omschrijving volgt."}
                    </p>
                    <a
                      href={whatsappUrl(
                        `Hallo Royal Wellness Lounge, ik wil graag een afspraak maken voor: ${item.name}.`,
                      )}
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
