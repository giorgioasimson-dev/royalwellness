"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { heroSlides } from "@/content/photos";

const INTERVAL = 6000;

// Slideshow van Royals eigen foto's. Vorm en grootte komen van de ouder (className).
// Pauzeert bij hover/focus en via de knop; bij prefers-reduced-motion wisselt hij niet vanzelf.
// Zonder JavaScript staat de eerste foto er gewoon.
export function HeroSlideshow({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = !paused && !hovered && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="diavoorstelling"
      aria-label="Foto's van Royal Wellness Lounge"
      className={`on-dark relative overflow-hidden bg-surface ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setHovered(false);
      }}
    >
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== index}
          className="absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <Photo
            photo={slide}
            priority={i === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`h-full w-full ${i === index && !reduced ? "slide-drift" : ""}`}
          />
        </div>
      ))}

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-green/85 px-2">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Diavoorstelling afspelen" : "Diavoorstelling pauzeren"}
          className="motion-reduce:hidden flex h-11 w-11 items-center justify-center text-ivory/85 hover:text-ivory"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
            {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
          </svg>
        </button>
        {heroSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Foto ${i + 1} van ${heroSlides.length}`}
            aria-current={i === index}
            className="flex h-11 w-9 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={`block h-2.5 w-2.5 rotate-45 transition-colors duration-200 ${
                i === index ? "bg-gold-logo" : "bg-ivory/60"
              }`}
              style={{ borderRadius: "0 100% 0 100%" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
