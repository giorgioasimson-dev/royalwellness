"use client";

import { useId, useState } from "react";
import { bookingMessage } from "@/config/site";
import { categories, publishedTreatments } from "@/content/treatments";
import { whatsappUrl } from "@/lib/links";

// Het "levende" onderdeel: kies een behandeling en zie het bericht dat in WhatsApp klaarstaat.
// Er wordt niets verstuurd of opgeslagen; de bezoeker verstuurt zelf in WhatsApp.
// Zonder JavaScript werkt de knop ook, met het algemene bericht.
export function BookingComposer() {
  const id = useId();
  const [choice, setChoice] = useState("");
  const message = choice
    ? `Hallo Royal Wellness Lounge, ik wil graag een afspraak maken voor: ${choice}.`
    : bookingMessage;

  return (
    <div className="grid gap-6 bg-surface p-6 lg:grid-cols-12 lg:gap-10 lg:p-10">
      <div className="lg:col-span-5">
        <label htmlFor={id} className="block text-[17px] font-semibold">
          Welke behandeling wil je?
        </label>
        <select
          id={id}
          name="behandeling"
          value={choice}
          onChange={(e) => setChoice(e.target.value)}
          className="mt-3 min-h-12 w-full rounded-[var(--radius-panel)] border border-text/40 bg-ivory px-4 text-[17px] text-text"
        >
          <option value="">Weet ik nog niet</option>
          {categories.map((c) => {
            const items = publishedTreatments.filter((t) => t.category === c.id);
            return items.length ? (
              <optgroup key={c.id} label={c.name}>
                {items.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </optgroup>
            ) : null;
          })}
        </select>
      </div>
      <div className="flex flex-col gap-5 lg:col-span-7">
        <p className="text-[16px] font-semibold" id={`${id}-preview-label`}>
          Dit bericht staat klaar in WhatsApp:
        </p>
        <blockquote
          aria-labelledby={`${id}-preview-label`}
          aria-live="polite"
          className="-mt-3 rounded-[0_16px_0_16px] bg-ivory px-5 py-4 text-[17px]"
        >
          {message}
        </blockquote>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-petal btn-green self-start"
        >
          Open WhatsApp
        </a>
      </div>
    </div>
  );
}
