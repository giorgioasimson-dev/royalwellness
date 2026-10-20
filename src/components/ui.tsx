import type { ReactNode } from "react";

/** Zichtbaar label voor waarden die Royal nog moet bevestigen. */
export function ExampleTag({ children = "voorbeeldprijs" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[0_8px_0_8px] bg-surface px-2 py-0.5 text-[14px] leading-tight font-medium whitespace-nowrap text-text">
      {children}
    </span>
  );
}

/** Plek voor een eigen foto van Royal, in de vorm van het lotusblad. */
export function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      data-placeholder="foto"
      role="img"
      aria-label={`Foto volgt: ${label}`}
      className={`flex items-center justify-center bg-green-soft p-6 text-center text-[14px] leading-snug text-ivory/85 ${className}`}
      style={{ borderRadius: "0 50% 0 50%" }}
    >
      <span aria-hidden="true">Foto volgt: {label}</span>
    </div>
  );
}

export function SectionTitle({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={`font-display text-[clamp(36px,4.2vw,60px)] leading-[1.05] font-medium tracking-[-0.015em] ${className}`}
    >
      {children}
    </h2>
  );
}
