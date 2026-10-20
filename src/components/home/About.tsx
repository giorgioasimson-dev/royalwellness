import Link from "next/link";
import { Photo, petalFrame } from "@/components/Photo";
import { ExampleTag, SectionTitle } from "@/components/ui";
import { photos } from "@/content/photos";

// Blueprint "Inset panel, shaped portrait". Teksten zijn placeholders tot Royal het verhaal aanlevert.
export function About() {
  return (
    <section aria-labelledby="over-title" className="px-3 lg:px-5">
      <div className="on-dark reveal relative overflow-hidden rounded-[var(--radius-card)] bg-brand-green text-ivory">
        <div className="container-page grid gap-12 pt-14 lg:grid-cols-12 lg:pt-24">
          <div className="lg:col-span-6">
            <SectionTitle id="over-title">
              <span className="block">Persoonlijke aandacht,</span>
              <span className="block">in alle rust.</span>
            </SectionTitle>
          </div>
          <div className="flex flex-col gap-12 lg:col-span-5 lg:col-start-8">
            <div className="max-w-[46ch]">
              <h3 className="flex flex-wrap items-center gap-3 text-[20px] font-semibold">
                Ons verhaal <ExampleTag>tekst volgt</ExampleTag>
              </h3>
              <p className="mt-3 text-[17px]">
                Hier komt het verhaal van de eigenaresse van Royal Wellness Lounge: hoe het begon en
                waar ze voor staat. Royal levert deze tekst nog aan.
              </p>
            </div>
            <div className="max-w-[46ch]">
              <h3 className="flex flex-wrap items-center gap-3 text-[20px] font-semibold">
                Het team <ExampleTag>tekst volgt</ExampleTag>
              </h3>
              <p className="mt-3 text-[17px]">
                Wie je behandelt en waar ieder in gespecialiseerd is. Namen en specialisaties volgen
                zodra Royal bevestigt wat gepubliceerd mag worden.
              </p>
            </div>
            <Link href="/over-ons/" className="btn-petal btn-gold self-start">
              Meer over ons
            </Link>
          </div>
        </div>
        <div className="container-page mt-14 lg:-mt-40">
          <Photo
            photo={photos.eigenaresse}
            sizes="(min-width: 1024px) 34vw, 78vw"
            className="mb-[-18%] aspect-[4/5] w-[78vw] max-w-[460px] lg:w-[34vw]"
            style={petalFrame}
          />
        </div>
      </div>
    </section>
  );
}
