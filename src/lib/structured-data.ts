import type { Business, BusinessField } from "@/content/business";

// schema.org voor het bedrijf, alleen met bevestigde feiten (docs/QUALITY.md):
// een veld komt er pas in als het in src/content/business de status "verified" heeft.
// Nooit aggregateRating, reviews of prijzen zonder bron.

const verified = <T>(field: BusinessField<T>): T | undefined =>
  field.status === "verified" && field.value !== null ? field.value : undefined;

export function businessJsonLd(business: Business, siteUrl?: string | null) {
  const street = verified(business.address);
  const city = verified(business.city);
  const phone = verified(business.phone);
  const whatsapp = verified(business.whatsapp);
  const email = verified(business.email);
  const sameAs = [verified(business.facebookUrl), verified(business.instagramUrl)].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: business.name,
  };
  if (siteUrl) data.url = siteUrl;
  if (phone) data.telephone = phone;
  if (email) data.email = email;
  if (street) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: street,
      ...(city ? { addressLocality: city } : {}),
      addressCountry: "SR",
    };
  }
  if (whatsapp) {
    data.contactPoint = {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: whatsapp,
      availableLanguage: ["nl"],
    };
  }
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

/** JSON veilig in een <script>-tag: geen "</script>" of HTML-commentaar mogelijk. */
export function jsonForScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
