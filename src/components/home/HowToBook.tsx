import { SectionTitle } from "@/components/ui";
import { BookingComposer } from "./BookingComposer";

// Blueprint "Many into one": losse lotusblaadjes (keuze) → een smalle band (je bericht) → nette rijen in goud (bevestigd).
// Posities zijn vast berekend, zodat de statische HTML altijd hetzelfde is.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const W = 1200;
const H = 260;
const S = 12; // grootte van een blaadje

type Leaf = { x: number; y: number; fill: string; r: number };

function leaves(): Leaf[] {
  const out: Leaf[] = [];
  // Links: los verspreid, twee lichte tinten.
  for (let i = 0; i < 52; i++) {
    out.push({
      x: 10 + rand(i) * 360,
      y: 20 + rand(i + 100) * (H - 40),
      fill: i % 2 ? "#d8d0c2" : "#c9d0bf",
      r: rand(i + 200) * 90,
    });
  }
  // Midden: samengetrokken tot een band van drie hoog.
  for (let i = 0; i < 48; i++) {
    out.push({ x: 420 + (i % 16) * 22, y: H / 2 - 22 + Math.floor(i / 16) * 18, fill: "#47593d", r: 0 });
  }
  // Rechts: in nette rijen, in het goudaccent.
  for (let i = 0; i < 40; i++) {
    out.push({ x: 830 + (i % 10) * 36, y: 50 + Math.floor(i / 10) * 46, fill: "#b49762", r: 0 });
  }
  return out;
}

const steps = [
  { name: "Kies", text: "Kies je behandeling hieronder, of laat het open en vraag advies." },
  { name: "Stuur", text: "WhatsApp opent met je bericht klaar. Jij verstuurt het zelf." },
  { name: "Bevestigd", text: "Royal antwoordt en bevestigt je afspraak. Pas dan staat hij vast." },
];

export function HowToBook() {
  const data = leaves();
  return (
    <section aria-labelledby="boeken-title" className="container-page py-[clamp(96px,12vw,200px)]">
      <div className="reveal max-w-[36ch]">
        <SectionTitle id="boeken-title" className="text-brand-green">
          Zo boek je je afspraak
        </SectionTitle>
        <p className="mt-5 text-[17px]">
          Boeken gaat via WhatsApp. Er staat al een bericht voor je klaar; je hoeft het alleen nog te
          versturen.
        </p>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="reveal mt-12 hidden w-full md:block"
        role="img"
        aria-label="Van losse keuzes, via één bericht, naar een vaste afspraak"
      >
        {data.map((l, i) => (
          <rect
            key={i}
            x={l.x}
            y={l.y}
            width={S}
            height={S}
            fill={l.fill}
            transform={`rotate(${45 + l.r} ${l.x + S / 2} ${l.y + S / 2})`}
            // het lotusblad: twee ronde, twee spitse hoeken
            clipPath="url(#leaf)"
          />
        ))}
        <defs>
          <clipPath id="leaf" clipPathUnits="objectBoundingBox">
            <path d="M0 0 A1 1 0 0 1 1 1 A1 1 0 0 1 0 0Z" />
          </clipPath>
        </defs>
      </svg>

      <ol className="reveal mt-10 grid gap-8 md:grid-cols-3">
        {steps.map((s) => (
          <li key={s.name}>
            <h3 className="flex items-center gap-3 text-[20px] font-semibold text-brand-green">
              <span className="petal-dot text-gold-accent" aria-hidden="true" />
              {s.name}
            </h3>
            <p className="mt-2 max-w-[32ch] text-[16px]">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="reveal mt-14">
        <BookingComposer />
      </div>
    </section>
  );
}
