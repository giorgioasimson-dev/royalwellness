import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TreatmentFacts, treatmentMessage } from "@/components/home/TreatmentList";
import { Photo, petalFrame } from "@/components/Photo";
import { ExampleTag, PageHeader, PhotoPlaceholder, PlaceholderText } from "@/components/ui";
import { categories, formatPrice, publishedTreatments } from "@/content/treatments";
import { whatsappUrl } from "@/lib/links";

// Alleen de behandelingen uit de content bestaan als pagina (statische export).
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedTreatments.map((t) => ({ slug: t.slug }));
}

const find = (slug: string) => publishedTreatments.find((t) => t.slug === slug);

export async function generateMetadata({
  params,
}: PageProps<"/behandelingen/[slug]">): Promise<Metadata> {
  const item = find((await params).slug);
  if (!item) return {};
  return {
    title: item.name,
    description: `${item.name} bij Royal Wellness Lounge. Boek je afspraak via WhatsApp.`,
  };
}

// Onderdelen per behandeling uit docs/CONTENT.md. Royal levert de tekst; tot dan staat er een gemarkeerde placeholder.
const parts = [
  { id: "voor-wie", title: "Voor wie", hint: "Voor wie deze behandeling bedoeld is." },
  { id: "wat-gebeurt-er", title: "Wat gebeurt er", hint: "Hoe de behandeling stap voor stap verloopt." },
  { id: "voorbereiding", title: "Voorbereiding", hint: "Wat je vooraf moet weten of doen." },
  { id: "nazorg", title: "Nazorg", hint: "Wat je na de behandeling kunt verwachten." },
];

export default async function TreatmentPage({ params }: PageProps<"/behandelingen/[slug]">) {
  const item = find((await params).slug);
  if (!item) notFound();

  const category = categories.find((c) => c.id === item.category);
  const price = formatPrice(item);
  const related = publishedTreatments.filter(
    (t) => t.category === item.category && t.slug !== item.slug,
  );

  return (
    <>
      <PageHeader
        title={item.name}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Behandelingen", href: "/behandelingen/" },
          ...(category ? [{ label: category.name, href: `/behandelingen/#${category.id}` }] : []),
          { label: item.name },
        ]}
        intro={`${category?.kind ?? "Behandeling"} bij Royal Wellness Lounge. Je boekt via WhatsApp; je afspraak staat vast zodra Royal hem bevestigt.`}
        aside={
          item.image ? (
            <Photo
              photo={item.image}
              priority
              sizes="(min-width: 1024px) 30vw, 0px"
              className="aspect-[4/5] w-full max-w-[400px]"
              style={petalFrame}
            />
          ) : (
            <PhotoPlaceholder label={item.name} className="aspect-[4/5] w-full max-w-[400px] bg-[#4f6345]!" />
          )
        }
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
          {price && (
            <p className="font-display text-[36px] leading-none tabular-nums">{price}</p>
          )}
          <TreatmentFacts item={item} />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={whatsappUrl(treatmentMessage(item.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-petal btn-gold"
          >
            Boek via WhatsApp
          </a>
          <Link
            href="/behandelingen/"
            className="flex min-h-11 items-center text-[16px] font-medium underline decoration-gold-accent decoration-2 underline-offset-[6px] hover:text-gold-logo"
          >
            Alle behandelingen
          </Link>
        </div>
      </PageHeader>

      <div className="container-page grid gap-14 py-[clamp(64px,10vw,160px)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-[52ch] text-[17px] lg:text-[20px]">
            {item.shortDescription ?? (
              <PlaceholderText>
                De omschrijving van deze behandeling volgt. Royal levert de tekst aan; tot die tijd
                beantwoorden we je vragen graag via WhatsApp.
              </PlaceholderText>
            )}
          </p>

          <div className="mt-14 flex flex-col gap-10">
            {parts.map((p) => (
              <section key={p.id} aria-labelledby={p.id} className="reveal">
                <h2
                  id={p.id}
                  className="font-display text-[36px] leading-tight font-medium text-brand-green"
                >
                  {p.title}
                </h2>
                <p className="mt-3 flex max-w-[52ch] flex-wrap items-center gap-x-3 gap-y-1 text-[17px] text-text/75">
                  <ExampleTag>tekst volgt</ExampleTag>
                  {p.hint}
                </p>
              </section>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
          {item.image ? (
            <Photo
              photo={item.image}
              sizes="90vw"
              className="aspect-[4/5] w-full max-w-[420px] lg:hidden"
              style={petalFrame}
            />
          ) : (
            <PhotoPlaceholder label={item.name} className="aspect-[4/5] w-full max-w-[420px] lg:hidden" />
          )}
          <div className="reveal bg-surface p-6 lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:p-8">
            <p className="text-[17px] font-semibold">Zin in {item.name}?</p>
            <p className="mt-2 text-[16px]">Het bericht staat klaar in WhatsApp; jij verstuurt het zelf.</p>
            <a
              href={whatsappUrl(treatmentMessage(item.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-petal btn-green mt-5"
            >
              Boek via WhatsApp
            </a>
            {related.length > 0 && (
              <section aria-labelledby="meer-title" className="mt-10">
                <h2
                  id="meer-title"
                  className="font-display text-[28px] leading-tight font-medium text-brand-green"
                >
                  Meer in {category?.name ?? "deze categorie"}
                </h2>
                <ul className="mt-4 flex flex-col">
                  {related.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/behandelingen/${t.slug}/`}
                        className="flex min-h-11 items-center gap-3 text-[17px] font-medium hover:text-brand-green hover:underline"
                      >
                        <span className="petal-dot text-gold-accent" aria-hidden="true" />
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
