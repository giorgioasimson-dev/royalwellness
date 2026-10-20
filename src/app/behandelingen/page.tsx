import type { Metadata } from "next";
import { PreviewNotice, TreatmentList } from "@/components/home/TreatmentList";
import { HowToBook } from "@/components/home/HowToBook";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Behandelingen",
  description:
    "Alle behandelingen van Royal Wellness Lounge: gezicht, massage en lichaam, haar, handen en voeten.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHeader
        title="Behandelingen"
        crumbs={[{ label: "Home", href: "/" }, { label: "Behandelingen" }]}
        intro="Gezicht, massage en lichaam, haar, handen en voeten. Kies een behandeling en boek via WhatsApp."
      />
      <div className="container-page pt-10">
        <PreviewNotice />
      </div>
      <TreatmentList variant="page" />
      <HowToBook />
    </>
  );
}
