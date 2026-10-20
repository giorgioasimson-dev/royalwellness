import Link from "next/link";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { bookingMessage } from "@/config/site";
import { business } from "@/content/business";
import { whatsappUrl } from "@/lib/links";

// Hero in de stijl van de banner: groen, dunne gouden rand, de slogan, echte HTML-tekst.
// Rechts (mobiel: eronder) een slideshow van Royals eigen foto's in de vorm van het lotusblad uit het logo.
export function Hero() {
  const place = business.city.status === "verified" ? ` in ${business.city.value}` : "";
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[calc(100svh-var(--bar-h)-var(--header-h))] overflow-hidden bg-brand-green text-ivory lg:items-center"
    >
      <div className="hero-petal" aria-hidden="true" />
      <div className="hero-petal hero-petal--line" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-3 border border-gold-accent/70 lg:inset-5"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-12 pt-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-7 lg:pl-[4%]">
          <p
            lang="en"
            className="rise font-display text-[17px] font-semibold tracking-[0.16em] text-gold-logo uppercase lg:text-[20px]"
          >
            We make a different you
          </p>
          <h1
            id="hero-title"
            style={{ ["--i" as string]: 1 }}
            className="rise mt-5 font-display text-[clamp(36px,9.4vw,60px)] leading-[1.04] font-medium tracking-[-0.02em] lg:text-[clamp(56px,5vw,84px)]"
          >
            <span className="block">Een moment van rust.</span>
            <span className="block">Aandacht voor jou.</span>
          </h1>
          <p
            style={{ ["--i" as string]: 2 }}
            className="rise mt-8 max-w-[36ch] text-[17px] leading-[1.6] lg:text-[20px]"
          >
            {business.name}
            {place}: gezicht, wimpers en wenkbrauwen, massage, haar, handen en voeten. Met
            persoonlijke aandacht.
          </p>
          <div
            style={{ ["--i" as string]: 3 }}
            className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href={whatsappUrl(bookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-petal btn-gold"
            >
              Boek je afspraak
            </a>
            <Link
              href="/behandelingen/"
              className="flex min-h-11 items-center text-[16px] font-medium underline decoration-gold-accent decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-gold-logo"
            >
              Bekijk behandelingen
            </Link>
          </div>
        </div>

        <HeroSlideshow className="rise mx-auto w-[min(72vw,360px)] [--i:2] lg:col-span-5 lg:col-start-8 lg:w-full lg:max-w-[420px] [&>div:first-child]:aspect-[4/5]" />
      </div>
    </section>
  );
}
