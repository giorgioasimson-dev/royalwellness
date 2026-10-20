// Site-config: lopende balk, menu en schakelaars (zie docs/ARCHITECTURE.md).
// Bedrijfsgegevens staan in src/content/business; hier alleen doorverwezen.

import { whatsappUrl } from "@/lib/links";

export { business } from "@/content/business";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  /** Directe link, of de pagina waar het submenu naartoe leidt. */
  href: string;
  children?: readonly NavLink[];
}

/** Definitief domein (canonical, sitemap, structured data). null tot Royal het domein bevestigt (TASKS.md). */
export const siteUrl: string | null = null;

export const bookingMessage =
  "Hallo Royal Wellness Lounge, ik wil graag een afspraak maken.";

export const siteConfig = {
  announcement: {
    // Engelstalig, bevestigd door Gio (20 okt 2026); "your" wordt in goud getoond.
    text: { before: "Welcome in ", highlight: "your", after: " Royal Wellness Lounge" },
    lang: "en",
    action: { label: "Boek je afspraak", message: bookingMessage },
  },

  // Voorstel uit docs/DESIGN_SYSTEM.md, nog te bevestigen door Royal (TASKS.md).
  nav: [
    {
      label: "Behandelingen",
      href: "/behandelingen/",
      children: [
        { label: "Gezicht", href: "/behandelingen/#gezicht" },
        { label: "Wimpers & wenkbrauwen", href: "/behandelingen/#wimpers-wenkbrauwen" },
        { label: "Massage & lichaam", href: "/behandelingen/#massage-lichaam" },
        { label: "Haar", href: "/behandelingen/#haar" },
        { label: "Handen & voeten", href: "/behandelingen/#handen-voeten" },
        { label: "Alle behandelingen", href: "/behandelingen/" },
      ],
    },
    { label: "Prijzen", href: "/prijzen/" },
    {
      label: "Over ons",
      href: "/over-ons/",
      children: [
        { label: "Ons verhaal", href: "/over-ons/#verhaal" },
        { label: "Team", href: "/over-ons/#team" },
      ],
    },
    {
      label: "Adres & contact",
      href: "/contact/",
      children: [
        { label: "Adres en route", href: "/contact/#adres" },
        { label: "Openingstijden", href: "/contact/#openingstijden" },
        { label: "WhatsApp", href: whatsappUrl(bookingMessage), external: true },
      ],
    },
  ] satisfies readonly NavItem[],

  // Schakelaars: staat er een uit, dan is er geen knop, route of lege sectie.
  features: {
    giftcard: { enabled: false },
    booking: { fresha: { enabled: false, baseUrl: null as string | null } },
    reviews: { enabled: false },
    lang: { en: { enabled: false } },
  },
} as const;
