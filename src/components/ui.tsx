import Link from "next/link";
import type { ReactNode } from "react";
import { isProduction } from "@/config/env";

/** Tekst die Royal nog moet aanleveren. Blokkeert de productiebuild (zie scripts/check-site.mjs). */
export function PlaceholderText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span data-placeholder="tekst" className={className}>
      {children}
    </span>
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Kruimelpad" className="text-[16px]">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-3">
            {i > 0 && <span className="petal-dot text-[10px] text-gold-accent" aria-hidden="true" />}
            {c.href ? (
              <Link href={c.href} className="text-ivory/85 underline-offset-4 hover:text-gold-logo hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Kop van een binnenpagina: groen vlak, kruimelpad, h1 en één zin; het lotusblad snijdt rechts in. */
export function PageHeader({
  title,
  intro,
  crumbs,
  children,
  aside,
}: {
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  /** Alleen op desktop, rechts in de kop (bijv. de foto van de behandeling). */
  aside?: ReactNode;
}) {
  return (
    <header className="on-dark relative isolate overflow-hidden bg-brand-green text-ivory">
      {/* Het lotusblad vult de rechterkant; met een foto (aside) neemt die de plek in. */}
      <div className={aside ? "lg:hidden" : undefined}>
        <div
          aria-hidden="true"
          className="page-petal absolute top-1/2 right-[-28vw] -z-10 aspect-square w-[60vw] -translate-y-1/2 rotate-45 bg-green-soft lg:right-[2vw] lg:w-[40vw]"
          style={{ borderRadius: "0 100% 0 100%" }}
        />
        <div
          aria-hidden="true"
          className="page-petal absolute top-1/2 right-[9vw] -z-10 hidden aspect-square w-[26vw] -translate-y-1/2 rotate-45 border-[1.5px] border-gold-accent/70 lg:block"
          style={{ borderRadius: "0 100% 0 100%" }}
        />
      </div>
      <div className="container-page grid pt-8 pb-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-10 lg:pb-20">
        <div className="lg:col-span-7">
          <div className="rise">
            <Breadcrumbs items={crumbs} />
          </div>
          <h1
            style={{ ["--i" as string]: 1 }}
            className="rise mt-8 max-w-[18ch] font-display text-[clamp(36px,9.4vw,60px)] leading-[1.04] font-medium tracking-[-0.02em] lg:text-[clamp(60px,5.4vw,78px)]"
          >
            {title}
          </h1>
          {intro && (
            <div style={{ ["--i" as string]: 2 }} className="rise mt-6 max-w-[52ch] text-[17px] lg:text-[20px]">
              {intro}
            </div>
          )}
          {children && (
            <div style={{ ["--i" as string]: 3 }} className="rise">
              {children}
            </div>
          )}
        </div>
        {aside && <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">{aside}</div>}
      </div>
    </header>
  );
}

/**
 * Zichtbaar label voor waarden die Royal nog moet bevestigen.
 * data-placeholder: scripts/check-site.mjs laat een productiebuild falen zolang dit ergens staat.
 */
export function ExampleTag({ children = "voorbeeldprijs" }: { children?: ReactNode }) {
  return (
    <span data-placeholder="label" className="inline-flex items-center rounded-[0_8px_0_8px] bg-surface font-sans tracking-normal px-2 py-0.5 text-[14px] leading-tight font-medium whitespace-nowrap text-text">
      {children}
    </span>
  );
}

/**
 * Plek voor een eigen foto van Royal, in de vorm van het lotusblad.
 * Alleen op previews: een ontbrekende foto blokkeert de livegang niet, de plek verdwijnt dan gewoon.
 */
export function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  if (isProduction) return null;
  return (
    <div
      data-photo-placeholder
      role="img"
      aria-label={`Foto volgt: ${label}`}
      className={`flex items-center justify-center bg-green-soft p-6 text-center text-[14px] leading-snug text-ivory/85 ${className}`}
      style={{ borderRadius: "0 50% 0 50%" }}
    >
      <span aria-hidden="true">Foto volgt: {label}</span>
    </div>
  );
}

export function SectionTitle({
  id,
  children,
  className = "",
  as: Tag = "h2",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      id={id}
      className={`font-display text-[clamp(36px,4.2vw,60px)] leading-[1.05] font-medium tracking-[-0.015em] ${className}`}
    >
      {children}
    </Tag>
  );
}
