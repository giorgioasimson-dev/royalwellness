// Behandelingen (zie docs/CONTENT.md en docs/ARCHITECTURE.md).
// GEEN echte tarieven: elke prijs en duur hieronder is `placeholder` of `historical`.
// Vóór livegang vervangt Royal elke waarde, of de behandeling wordt verborgen (published: false).

import { isProduction } from "@/config/env";
import { photos, type Photo } from "@/content/photos";

export type CategoryId =
  | "gezicht"
  | "wimpers-wenkbrauwen"
  | "massage-lichaam"
  | "haar"
  | "handen-voeten";
export type PriceMode = "fixed" | "from" | "on_request" | "unconfirmed";
export type ValueStatus = "verified" | "historical" | "placeholder";

export interface Treatment {
  id: string;
  slug: string;
  category: CategoryId;
  name: string;
  shortDescription: string | null;
  /** Bedrag in SRD; null = geen prijs tonen (nooit als 0). */
  price: number | null;
  priceMode: PriceMode;
  priceStatus: ValueStatus;
  durationMinutes: number | null;
  durationStatus: ValueStatus;
  source: string;
  status: "draft" | "verified" | "archived";
  published: boolean;
  /** Eigen foto van Royal (src/content/photos.ts); ontbreekt hij, dan tonen we geen beeld. */
  image?: Photo;
}

export const categories: { id: CategoryId; name: string; kind: string }[] = [
  { id: "gezicht", name: "Gezicht", kind: "Gezichtsbehandeling" },
  { id: "wimpers-wenkbrauwen", name: "Wimpers & wenkbrauwen", kind: "Wimper- en wenkbrauwbehandeling" },
  { id: "massage-lichaam", name: "Massage & lichaam", kind: "Massage- en lichaamsbehandeling" },
  { id: "haar", name: "Haar", kind: "Haarbehandeling" },
  { id: "handen-voeten", name: "Handen & voeten", kind: "Behandeling voor handen en voeten" },
];

const t = (
  slug: string,
  category: CategoryId,
  name: string,
  price: number,
  priceMode: PriceMode,
  priceStatus: ValueStatus,
  durationMinutes: number,
  source: string,
  image?: Photo,
): Treatment => ({
  id: slug,
  slug,
  category,
  name,
  shortDescription: null,
  price,
  priceMode,
  priceStatus,
  durationMinutes,
  durationStatus: "placeholder",
  source,
  status: "draft",
  published: true,
  image,
});

/** Behandeling waarvan alleen de naam bekend is (uit Royals eigen posts); optioneel een voorbeeldprijs, duur volgt. */
const named = (
  slug: string,
  category: CategoryId,
  name: string,
  source: string,
  image?: Photo,
  price: number | null = null,
): Treatment => ({
  id: slug,
  slug,
  category,
  name,
  shortDescription: null,
  price,
  priceMode: price === null ? "unconfirmed" : "fixed",
  priceStatus: "placeholder",
  durationMinutes: null,
  durationStatus: "placeholder",
  source,
  status: "draft",
  published: true,
  image,
});

// Voorbeeldprijzen: oorspronkelijke placeholders × 2,5 en vier nieuwe bedragen (op verzoek van Gio, 20 okt 2026).
// Geen echte tarieven; de productiebuild blijft ze weigeren tot Royal ze bevestigt.
export const treatments: Treatment[] = [
  t("royal-facial", "gezicht", "Royal Facial", 2375, "fixed", "placeholder", 60, "Facebookbericht", photos.facial),
  t("korean-glow-treatment", "gezicht", "Korean Glow Treatment", 3125, "fixed", "placeholder", 60, "Fototitel Facebook", photos.huid),
  t("v-lift-treatment", "gezicht", "V Lift Treatment", 3375, "fixed", "placeholder", 60, "Fototitel Facebook", photos.facialApparaat),
  t("green-sea-peeling", "gezicht", "Green Sea Peeling", 2750, "fixed", "placeholder", 45, "Fototitel Facebook", photos.groenMasker),
  named("snoezeluurtje", "gezicht", "Snoezeluurtje", "Post en foto van Royal (okt 2026)", photos.snoezeluurtje, 2500),
  named("wimperextensions", "wimpers-wenkbrauwen", "Wimperextensions", "Post en foto van Royal (okt 2026)", photos.wimperextensions, 2250),
  named("lash-lift", "wimpers-wenkbrauwen", "Lash lift", "Foto van Royal (okt 2026)", photos.lashLift, 1500),
  named("wenkbrauwen", "wimpers-wenkbrauwen", "Wenkbrauwbehandeling", "Foto van Royal (okt 2026); soort behandeling nog bevestigen", photos.wenkbrauwen, 1000),
  t("full-body-relax-massage", "massage-lichaam", "Full Body Relax Massage", 1625, "from", "placeholder", 60, "Facebookpromotie juli 2023", photos.massageRug),
  t("body-balance-therapie", "massage-lichaam", "Body Balance Therapie", 3625, "fixed", "placeholder", 75, "Facebookpromotie, datum onbekend", photos.massageHanden),
  t("crown-curl-treatment", "haar", "The Crown Curl Treatment", 3750, "fixed", "placeholder", 90, "Videotitel feb 2026", photos.haarKrullen),
  t("haarkleuring-finnleys", "haar", "Haarkleuring met Finnley's", 2000, "from", "placeholder", 120, "Videotitel en foto Facebook", photos.haarBalayage),
  t("paraffinebehandeling", "handen-voeten", "Paraffinebehandeling handen/voeten", 1125, "fixed", "placeholder", 30, "Facebookbericht", photos.voeten),
];

export { isProduction };

/** Wat nog niet door Royal bevestigd is, mag niet live: de productiebuild faalt dan. */
export function assertPublishable(records: Treatment[]): void {
  const problems = records
    .filter((r) => r.published)
    .flatMap((r) => {
      const issues: string[] = [];
      if (r.priceStatus !== "verified") issues.push(`priceStatus=${r.priceStatus}`);
      if (r.durationStatus !== "verified") issues.push(`durationStatus=${r.durationStatus}`);
      if (r.priceMode === "unconfirmed") issues.push("priceMode=unconfirmed");
      return issues.length ? [`${r.slug}: ${issues.join(", ")}`] : [];
    });
  if (problems.length) {
    throw new Error(
      `Productiebuild gestopt: ${problems.length} gepubliceerde behandeling(en) zijn niet bevestigd.\n` +
        problems.join("\n"),
    );
  }
}

if (isProduction) assertPublishable(treatments);

export const publishedTreatments = treatments.filter((r) => r.published);

/** Toon het label "voorbeeldprijs" (alleen op previews; in productie bestaan zulke records niet). */
export const isExampleValue = (status: ValueStatus) => status !== "verified";

const nf = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 0 });

export function formatPrice(r: Treatment): string | null {
  if (r.price === null || r.priceMode === "on_request" || r.priceMode === "unconfirmed") return null;
  return `${r.priceMode === "from" ? "vanaf " : ""}SRD ${nf.format(r.price)}`;
}
