import Link from "next/link";
import { PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Deze pagina bestaat niet"
        crumbs={[{ label: "Home", href: "/" }, { label: "Niet gevonden" }]}
        intro="De link klopt niet, of de pagina is verplaatst."
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/" className="btn-petal btn-gold">
            Naar de homepage
          </Link>
          <Link
            href="/behandelingen/"
            className="flex min-h-11 items-center text-[16px] font-medium underline decoration-gold-accent decoration-2 underline-offset-[6px] hover:text-gold-logo"
          >
            Bekijk behandelingen
          </Link>
        </div>
      </PageHeader>
    </>
  );
}
