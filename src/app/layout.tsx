import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { isProduction } from "@/config/env";
import { siteUrl } from "@/config/site";
import { business } from "@/content/business";
import { businessJsonLd, jsonForScript } from "@/lib/structured-data";
import "./globals.css";

// Lettertypes zelf gehost in src/app/fonts (SIL Open Font License; Latijnse subset, variabel).
// Geen verzoek naar Google, ook niet tijdens de build (next/font/google faalde daar met Turbopack).
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-500-600-latin.woff2",
  weight: "500 600",
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-400-700-latin.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${business.name} | Wellness & haarverzorging`,
    template: `%s | ${business.name}`,
  },
  description:
    "Royal Wellness Lounge: gezichtsbehandelingen, massage, haarverzorging en meer. Boek je afspraak via WhatsApp.",
  // Previews nooit indexeren; productie wel.
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  // Deelafbeelding volgt zodra er goedgekeurd beeld is (docs/QUALITY.md).
  openGraph: { type: "website", locale: "nl_SR", siteName: business.name },
};

export const viewport: Viewport = {
  themeColor: "#3a4932",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#inhoud"
          className="sr-only z-50 bg-ivory px-4 py-3 text-brand-green focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Naar de inhoud
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="inhoud" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          // Alleen bevestigde bedrijfsgegevens, zie src/lib/structured-data.ts.
          dangerouslySetInnerHTML={{ __html: jsonForScript(businessJsonLd(business, siteUrl)) }}
        />
      </body>
    </html>
  );
}
