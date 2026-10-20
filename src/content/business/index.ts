// Enige bron voor bedrijfsgegevens (zie AGENTS.md en docs/CONTENT.md).
// Nooit hard coderen op pagina's. Onbekend = null, niet verzinnen.

export type VerificationStatus = "verified" | "unconfirmed";

export interface BusinessField<T> {
  value: T;
  status: VerificationStatus;
  source: string;
  checkedAt: string;
}

export interface Business {
  name: string;
  address: BusinessField<string>;
  city: BusinessField<string | null>;
  country: string;
  /** Belnummer in E.164. */
  phone: BusinessField<string>;
  /** WhatsApp-nummer in E.164, apart van het belnummer. */
  whatsapp: BusinessField<string>;
  email: BusinessField<string>;
  facebookUrl: BusinessField<string | null>;
  instagramUrl: BusinessField<string | null>;
  openingHours: BusinessField<null>;
}

export const business: Business = {
  name: "Royal Wellness Lounge",
  address: {
    value: "Commissaris Weythingweg 565A",
    status: "unconfirmed",
    source: "Facebook-pagina",
    checkedAt: "2026-10-20",
  },
  city: {
    // Facebook zegt Paramaribo, Fresha zegt Wanica. Royal kiest.
    value: null,
    status: "unconfirmed",
    source: "Facebook / Fresha (tegenstrijdig)",
    checkedAt: "2026-10-20",
  },
  country: "Suriname",
  phone: {
    value: "+5978880708",
    status: "verified",
    source: "Bevestigd door Giorgio (ook op Facebook)",
    checkedAt: "2026-10-20",
  },
  whatsapp: {
    value: "+5977547357",
    status: "verified",
    source: "Bevestigd door Giorgio",
    checkedAt: "2026-10-20",
  },
  email: {
    value: "info@royalwellnesslounge.com",
    status: "unconfirmed",
    source: "Facebook-pagina",
    checkedAt: "2026-10-20",
  },
  facebookUrl: {
    value: null,
    status: "unconfirmed",
    source: "Exacte URL nog niet vastgelegd",
    checkedAt: "2026-10-20",
  },
  instagramUrl: {
    value: null,
    status: "unconfirmed",
    source: "Account royalwellnesslounge genoemd, niet bekeken",
    checkedAt: "2026-10-20",
  },
  openingHours: {
    value: null,
    status: "unconfirmed",
    source: "Niet gevonden",
    checkedAt: "2026-10-20",
  },
};
