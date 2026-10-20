"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/links";

const REPEAT = 6;

// Lopende balk: tekst loopt met CSS translateX, pauzeert bij hover/focus en via de knop;
// bij prefers-reduced-motion staat hij stil (zie globals.css).
export function AnnouncementBar() {
  const { text, lang, action } = siteConfig.announcement;
  const fullText = `${text.before}${text.highlight}${text.after}`;
  const [paused, setPaused] = useState(false);

  const group = (key: string) => (
    <span className="flex shrink-0 items-center" key={key}>
      {Array.from({ length: REPEAT }, (_, i) => (
        <span key={i} className="flex items-center">
          <span lang={lang} className="px-6 whitespace-nowrap">
            {text.before}
            <span className="font-semibold text-gold-logo">{text.highlight}</span>
            {text.after}
          </span>
          <span className="petal-dot text-gold-accent" />
        </span>
      ))}
    </span>
  );

  return (
    <div
      className="marquee on-dark relative flex h-[var(--bar-h)] items-center bg-brand-green text-[16px] text-ivory"
      data-paused={paused}
    >
      <p lang={lang} className="sr-only">
        {fullText}
      </p>
      <div className="min-w-0 flex-1 overflow-hidden" aria-hidden="true">
        <div className="marquee-track">
          {group("a")}
          {group("b")}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Lopende tekst afspelen" : "Lopende tekst pauzeren"}
        className="motion-reduce:hidden flex h-[var(--bar-h)] w-11 shrink-0 items-center justify-center text-ivory/80 hover:text-ivory"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
          {paused ? (
            <path d="M3 1.5v11l9-5.5z" />
          ) : (
            <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />
          )}
        </svg>
      </button>
      <a
        href={whatsappUrl(action.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-[var(--bar-h)] shrink-0 items-center bg-gold-logo pr-[max(var(--gutter),calc((100vw_-_1200px)_/_2))] pl-5 text-[16px] font-semibold text-text transition-colors duration-200 hover:bg-[#f0c23a]"
      >
        {action.label}
      </a>
    </div>
  );
}
