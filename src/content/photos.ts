// Eigen foto's van Royal (aangeleverd door Giorgio, 20 oktober 2026).
// Webversies in public/photos/<id>-<480|800|1200>.jpg, gemaakt met scripts/process-photos.sh.
// w/h = afmetingen na bijsnijden; versies worden nooit groter dan het origineel.

export interface Photo {
  id: string;
  w: number;
  h: number;
  alt: string;
  /** CSS object-position, om het onderwerp in beeld te houden bij bijsnijden. */
  position?: string;
}

const photo = (id: string, w: number, h: number, alt: string, position?: string): Photo => ({
  id,
  w,
  h,
  alt,
  position,
});

export const photos = {
  // Slide 1 (post "Royalty routine" van Royal, bijgesneden) en 2 vervangen op 20 okt 2026 (aangeleverd door Giorgio).
  slide1: photo("slide-1", 775, 775, "Gezichtsmasker met bloemblaadjes tijdens een gezichtsbehandeling", "45% 45%"),
  slide2: photo("slide-2", 1440, 1800, "Lang, steil bruin haar met koperkleurige highlights, van achteren gezien voor een wand met bladeren en lotusbloemen", "50% 40%"),
  slide3: photo("slide-3", 720, 960, "Lang haar met koperkleurige highlights en losse krullen", "50% 45%"),
  eigenaresse: photo("eigenaresse", 1365, 2048, "De eigenaresse van Royal Wellness Lounge tijdens een gezichtsbehandeling", "50% 35%"),
  haarBalayage: photo("haar-balayage", 1440, 1800, "Lang haar met zandblonde balayage en zachte krullen"),
  haarKrullen: photo("haar-krullen", 650, 800, "Donker haar in losse krullen, van achteren gezien", "50% 45%"),
  snoezeluurtje: photo("snoezeluurtje", 1092, 1092, "Gezicht met een verzorgend masker, ontspannen op de behandeltafel"),
  wimperextensions: photo("wimperextensions", 1166, 1166, "Close-up van een oog met wimperextensions"),
  lashLift: photo("lash-lift", 1080, 1080, "Voor en na een lash lift: links de natuurlijke wimpers, rechts gelift"),
  wenkbrauwen: photo("wenkbrauwen", 960, 960, "Close-up van een wenkbrauw na de behandeling"),
  // Aangeleverd door Giorgio op 20 okt 2026 voor de behandelingen zonder foto. Herkomst/gebruiksrecht nog bevestigen.
  massageRug: photo("massage-rug", 799, 666, "Rugmassage: handen van de masseur op de rug"),
  massageHanden: photo("massage-handen", 556, 365, "Massage met olie op de rug"),
  groenMasker: photo("groen-masker", 1610, 1827, "Een groen gezichtsmasker wordt aangebracht", "50% 35%"),
  facialApparaat: photo("facial-apparaat", 724, 483, "Gezichtsbehandeling met een apparaatje op de wang", "45% 50%"),
  voeten: photo("voeten", 502, 500, "Voeten bij een schaal met bloemen en een kaarsje"),
  facial: photo("facial", 334, 330, "Ontspannen gezicht tijdens een gezichtsbehandeling"),
  huid: photo("huid", 702, 960, "Huid van de wang van dichtbij", "50% 40%"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const heroSlides: Photo[] = [photos.slide1, photos.slide2, photos.slide3];

const STEPS = [480, 800, 1200];

/** srcset met de echte breedte van elk bestand. */
export function photoSrcSet(p: Photo): { src: string; srcSet: string } {
  const entries = STEPS.map((step) => ({ step, width: Math.min(step, p.w) }));
  const unique = entries.filter((e, i) => entries.findIndex((x) => x.width === e.width) === i);
  return {
    src: `/photos/${p.id}-800.jpg`,
    srcSet: unique.map((e) => `/photos/${p.id}-${e.step}.jpg ${e.width}w`).join(", "),
  };
}
