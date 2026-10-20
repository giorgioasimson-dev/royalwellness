import Link from "next/link";
import { isProduction } from "@/config/env";
import { bookingMessage } from "@/config/site";
import { whatsappUrl } from "@/lib/links";

// Hero in de stijl van de banner: groen, dunne gouden rand, de slogan, echte HTML-tekst.
// Het grote lotusblad (uit het logo) is het motief; de bannerfoto's komen erin zodra ze er zijn.
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[calc(100svh-var(--bar-h)-var(--header-h))] overflow-hidden bg-brand-green text-ivory max-lg:min-h-[640px] max-lg:pb-[58vw] sm:max-lg:pb-[38vw] lg:items-center"
    >
      <div className="hero-petal" aria-hidden="true" />
      <div className="hero-petal hero-petal--line" aria-hidden="true" />
      {/* PLACEHOLDER: hier komt een foto uit de banner van Royal (behandeltafel of tuin), gemaskeerd in het blad. */}
      {!isProduction && (
        <p
          data-photo-placeholder
          className="absolute bottom-[14vw] left-1/2 max-w-[16ch] -translate-x-1/2 text-center text-[14px] leading-snug text-ivory/80 sm:bottom-[10vw] lg:top-[55%] lg:bottom-auto lg:left-[78%] lg:-translate-y-1/2"
        >
          Foto volgt: beeld uit de banner van Royal
        </p>
      )}
      <div
        className="pointer-events-none absolute inset-3 border border-gold-accent/70 lg:inset-5"
        aria-hidden="true"
      />

      <div className="container-page relative pt-14 lg:py-24">
        <div className="max-w-[640px] lg:pl-[4%]">
          <p
            lang="en"
            className="rise font-display text-[17px] font-semibold tracking-[0.16em] text-gold-logo uppercase lg:text-[20px]"
          >
            We make a different you
          </p>
          <h1
            id="hero-title"
            style={{ ["--i" as string]: 1 }}
            className="rise mt-5 font-display text-[clamp(36px,9.4vw,60px)] leading-[1.04] font-medium tracking-[-0.02em] lg:w-max lg:text-[clamp(60px,5.4vw,88px)]"
          >
            <span className="block">Een moment van rust.</span>
            <span className="block">Aandacht voor jou.</span>
          </h1>
          <p
            style={{ ["--i" as string]: 2 }}
            className="rise mt-8 max-w-[34ch] text-[17px] leading-[1.6] lg:text-[20px]"
          >
            Royal Wellness Lounge is een wellness- en haarsalon: gezicht, massage, haar en handen
            &amp; voeten, met persoonlijke aandacht.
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
      </div>
    </section>
  );
}
