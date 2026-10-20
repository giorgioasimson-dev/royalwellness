import Link from "next/link";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { bookingMessage } from "@/config/site";
import { business } from "@/content/business";
import { whatsappUrl } from "@/lib/links";

// Klein lotusje (zelfde opbouw als in de footer) als sierelement.
function LotusMark() {
  const petal = "M0 0 C 70 -70 70 -230 0 -300 C -70 -230 -70 -70 0 0 Z";
  return (
    <svg viewBox="-420 -320 840 330" className="h-8 w-auto" aria-hidden="true">
      {[-64, -32, 0, 32, 64].map((r) => (
        <path
          key={r}
          d={petal}
          transform={`rotate(${r})`}
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
        />
      ))}
    </svg>
  );
}

// Hero: groene rand met dunne gouden lijn (zoals de banner), daarbinnen een licht vlak.
// Links de tekst, rechts een slideshow van Royals eigen foto's met een ronde hoek linksboven (mobiel: tekst eerst, foto eronder).
export function Hero() {
  const place = business.city.status === "verified" ? ` in ${business.city.value}` : "";
  return (
    <section aria-labelledby="hero-title" className="bg-brand-green p-3 lg:px-5 lg:pt-0 lg:pb-5">
      <div className="grid overflow-hidden border border-gold-accent/80 bg-ivory text-text lg:min-h-[calc(100svh-var(--bar-h)-var(--header-h)-20px)] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 pt-12 pb-10 sm:px-10 lg:py-20 lg:pr-12 lg:pl-[max(48px,calc((100vw-1200px)/2))]">
          <p
            lang="en"
            className="rise font-display text-[17px] font-semibold tracking-[0.18em] text-gold-text uppercase lg:text-[20px]"
          >
            We make a different you
          </p>
          <h1
            id="hero-title"
            style={{ ["--i" as string]: 1 }}
            className="rise mt-5 font-display text-[clamp(36px,9.4vw,60px)] leading-[1.04] font-medium tracking-[-0.02em] text-brand-green lg:text-[clamp(46px,3.9vw,70px)]"
          >
            <span className="block">Een moment van rust.</span>
            <span className="block">Aandacht voor jou.</span>
          </h1>
          <p
            style={{ ["--i" as string]: 2 }}
            className="rise mt-7 max-w-[38ch] text-[17px] leading-[1.6] lg:text-[20px]"
          >
            {business.name}
            {place}: gezicht, wimpers en wenkbrauwen, massage, haar, handen en voeten. Met
            persoonlijke aandacht.
          </p>
          <div
            style={{ ["--i" as string]: 3 }}
            className="rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href={whatsappUrl(bookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-petal btn-green"
            >
              Boek je afspraak
            </a>
            <Link
              href="/behandelingen/"
              className="flex min-h-11 items-center gap-2 text-[16px] font-medium text-brand-green underline decoration-gold-accent decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-text"
            >
              Bekijk behandelingen
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div
            style={{ ["--i" as string]: 4 }}
            className="rise mt-12 flex items-center gap-4 text-gold-accent lg:mt-16"
            aria-hidden="true"
          >
            <LotusMark />
            <span className="h-px w-40 bg-gold-accent/70" />
          </div>
        </div>

        <HeroSlideshow className="aspect-[4/5] w-full rounded-tl-[96px] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:rounded-tl-[min(16vw,240px)]" />
      </div>
    </section>
  );
}
