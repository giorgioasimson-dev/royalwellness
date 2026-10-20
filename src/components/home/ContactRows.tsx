import { PlaceholderText } from "@/components/ui";
import { bookingMessage } from "@/config/site";
import { business } from "@/content/business";
import { formatPhone, phoneUrl, whatsappUrl } from "@/lib/links";

// Blueprint "Address in display rows" (in plaats van het formulier uit het ontwerpblad:
// AGENTS.md staat geen contactformulier toe). Onbekende gegevens staan er gemarkeerd bij.
const row =
  "font-display text-[clamp(28px,7.4vw,40px)] leading-none lg:text-[clamp(60px,5.4vw,88px)]";
const inner = "container-page flex min-h-[84px] flex-wrap items-end gap-x-4 pb-4 lg:min-h-[150px] lg:pb-7";
const tones = ["bg-brand-green", "bg-[#34422d]"];

export function ContactRows({ className = "mt-[clamp(96px,12vw,200px)]" }: { className?: string }) {
  const rows = [
    { key: "naam", content: business.name },
    { key: "straat", content: <span id="adres">{business.address.value}</span> },
    {
      key: "plaats",
      // PLACEHOLDER: Paramaribo of Wanica, Royal kiest (TASKS.md).
      content: business.city.value ? (
        `${business.city.value}, ${business.country}`
      ) : (
        <span>
          {business.country} <PlaceholderText className="text-ivory/60">· plaats volgt</PlaceholderText>
        </span>
      ),
    },
    {
      key: "tijden",
      // PLACEHOLDER: openingstijden zijn nog niet bekend.
      content: (
        <span id="openingstijden">
          Openingstijden <PlaceholderText className="text-ivory/60">volgen</PlaceholderText>
        </span>
      ),
    },
    {
      key: "whatsapp",
      content: (
        <a
          href={whatsappUrl(bookingMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-gold-accent decoration-2 underline-offset-[0.15em] transition-colors duration-200 hover:text-gold-logo"
        >
          WhatsApp {formatPhone(business.whatsapp.value)}
        </a>
      ),
    },
    {
      key: "bel",
      content: (
        <a
          href={phoneUrl()}
          className="underline decoration-gold-accent decoration-2 underline-offset-[0.15em] transition-colors duration-200 hover:text-gold-logo"
        >
          Bel {formatPhone(business.phone.value)}
        </a>
      ),
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className={`on-dark text-ivory ${className}`}>
      <h2 id="contact-title" className="sr-only">
        Adres en contact
      </h2>
      <ul>
        {rows.map((r, i) => (
          <li key={r.key} className={`reveal ${row} ${tones[i % 2]}`}>
            <div className={inner}>{r.content}</div>
          </li>
        ))}
        <li className={`${row} reveal bg-gold-logo text-text`}>
          <div className={`${inner} items-center! justify-between pb-0! lg:pb-0!`}>
          <span>Tot snel</span>
          <a
            href={whatsappUrl(bookingMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Boek je afspraak via WhatsApp"
            className="mb-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-green text-ivory transition-transform duration-200 hover:scale-105 lg:h-[0.9em] lg:w-[0.9em]"
          >
            <svg width="40%" height="40%" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 10h13M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </a>
          </div>
        </li>
      </ul>
    </section>
  );
}
