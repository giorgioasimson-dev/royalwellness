import type { Metadata } from "next";
import { ContactInfo } from "@/components/ContactInfo";
import { Faq } from "@/components/home/Faq";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Adres & contact",
  description: "Adres, WhatsApp en telefoon van Royal Wellness Lounge.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Adres & contact"
        crumbs={[{ label: "Home", href: "/" }, { label: "Adres & contact" }]}
        intro="Boeken en vragen gaan het snelst via WhatsApp. Bellen kan ook."
      />
      <ContactInfo />
      <Faq />
    </>
  );
}
