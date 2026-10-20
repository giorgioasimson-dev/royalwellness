import type { Metadata } from "next";
import Link from "next/link";
import { PreviewNotice } from "@/components/home/TreatmentList";
import { ExampleTag, PageHeader } from "@/components/ui";
import { categories, formatPrice, isExampleValue, publishedTreatments } from "@/content/treatments";

export const metadata: Metadata = {
  title: "Prijzen",
  description: "Prijzen en duur van de behandelingen van Royal Wellness Lounge, in SRD.",
};

// Echte tabel per categorie. In productie bestaan hier alleen bevestigde prijzen (de build faalt anders).
export default function PricesPage() {
  const groups = categories
    .map((c) => ({ ...c, items: publishedTreatments.filter((t) => t.category === c.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        title="Prijzen"
        crumbs={[{ label: "Home", href: "/" }, { label: "Prijzen" }]}
        intro="Alle prijzen in Surinaamse dollar (SRD), met de duur van de behandeling."
      />
      <div className="container-page py-[clamp(64px,10vw,160px)]">
        <PreviewNotice />
        <div className="mt-12 flex flex-col gap-16">
          {groups.map((g) => (
            <section key={g.id} aria-labelledby={`prijzen-${g.id}`} className="reveal">
              <h2
                id={`prijzen-${g.id}`}
                className="font-display text-[clamp(28px,2.5vw,36px)] leading-none font-medium text-brand-green"
              >
                {g.name}
              </h2>
              <table className="mt-6 w-full border-collapse text-left text-[16px] lg:text-[17px]">
                <thead>
                  <tr className="border-b-2 border-brand-green">
                    <th scope="col" className="py-3 pr-4 font-semibold">
                      Behandeling
                    </th>
                    <th scope="col" className="py-3 pr-4 font-semibold whitespace-nowrap">
                      Duur
                    </th>
                    <th scope="col" className="py-3 text-right font-semibold">
                      Prijs
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((t) => {
                    const price = formatPrice(t);
                    return (
                      <tr key={t.slug} className="border-b border-border">
                        <th scope="row" className="py-4 pr-4 font-medium">
                          <Link
                            href={`/behandelingen/${t.slug}/`}
                            className="underline-offset-4 hover:text-brand-green hover:underline"
                          >
                            {t.name}
                          </Link>
                        </th>
                        <td className="py-4 pr-4 whitespace-nowrap tabular-nums">
                          {t.durationMinutes !== null ? `${t.durationMinutes} min` : "–"}
                        </td>
                        <td className="py-4 text-right tabular-nums">
                          <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
                            {t.priceMode === "unconfirmed" ? (
                              <ExampleTag>prijs volgt</ExampleTag>
                            ) : (
                              <>
                                {price && isExampleValue(t.priceStatus) && <ExampleTag />}
                                <span className="whitespace-nowrap">{price ?? "Op aanvraag"}</span>
                              </>
                            )}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
