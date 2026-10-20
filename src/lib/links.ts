import { business } from "@/content/business";

/** WhatsApp-link met voorgevuld bericht. Opent alleen het gesprek; versturen doet de bezoeker zelf. */
export function whatsappUrl(message: string): string {
  const number = business.whatsapp.value.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** tel:-link voor het belnummer. */
export function phoneUrl(): string {
  return `tel:${business.phone.value}`;
}

/** Leesbare notatie van een Surinaams nummer in E.164, bijv. +597 888-0708. */
export function formatPhone(e164: string): string {
  const match = e164.match(/^\+597(\d{3})(\d{4})$/);
  return match ? `+597 ${match[1]}-${match[2]}` : e164;
}
