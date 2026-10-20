import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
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

// next/font host de lettertypes zelf mee met de build; de browser vraagt niets op bij Google.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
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
