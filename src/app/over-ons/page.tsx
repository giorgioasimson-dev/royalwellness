import type { Metadata } from "next";
import { Photo, petalFrame } from "@/components/Photo";
import { ExampleTag, PageHeader, PhotoPlaceholder } from "@/components/ui";
import { photos } from "@/content/photos";
import { bookingMessage } from "@/config/site";
import { whatsappUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Over ons",
  description: "Het verhaal en het team van Royal Wellness Lounge.",
};

// Alles hieronder is placeholder: Royal levert verhaal, namen en foto's (TASKS.md).
const blocks = [
  {
    id: "verhaal",
    title: "Ons verhaal",
    text: "Hier komt het verhaal van de eigenaresse van Royal Wellness Lounge: hoe het begon, waar ze voor staat en wat je bij Royal kunt verwachten.",
    photo: "de eigenaresse",
    image: photos.eigenaresse,
  },
  {
    id: "team",
    title: "Het team",
    text: "Hier komen de mensen die je behandelen, met hun specialisaties. Namen en foto's volgen zodra Royal bevestigt wat gepubliceerd mag worden.",
    photo: "het team",
    image: undefined,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Over ons"
        crumbs={[{ label: "Home", href: "/" }, { label: "Over ons" }]}
        intro="Persoonlijke aandacht, pure producten en een oprechte focus op jouw welzijn."
      />
      <div className="container-page flex flex-col gap-[clamp(64px,10vw,160px)] py-[clamp(64px,10vw,160px)]">
        {blocks.map((b, i) => (
          <section
            key={b.id}
            id={b.id}
            aria-labelledby={`${b.id}-title`}
            className="reveal grid items-center gap-10 lg:grid-cols-12"
          >
            <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
              <h2
                id={`${b.id}-title`}
                className="font-display text-[clamp(36px,4.2vw,60px)] leading-[1.05] font-medium text-brand-green"
              >
                {b.title}
              </h2>
              <p className="mt-5">
                <ExampleTag>tekst volgt</ExampleTag>
              </p>
              <p className="mt-3 max-w-[52ch] text-[17px] lg:text-[20px]">{b.text}</p>
            </div>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : "lg:col-start-8"}`}>
              {b.image ? (
                <Photo
                  photo={b.image}
                  sizes="(min-width: 1024px) 34vw, 90vw"
                  className="aspect-[4/5] w-full max-w-[420px]"
                  style={petalFrame}
                />
              ) : (
                <PhotoPlaceholder label={b.photo} className="aspect-[4/5] w-full max-w-[420px]" />
              )}
            </div>
          </section>
        ))}
        <a
          href={whatsappUrl(bookingMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-petal btn-green self-start"
        >
          Boek je afspraak
        </a>
      </div>
    </>
  );
}
