import { PlaceholderText } from "@/components/ui";
import { bookingMessage } from "@/config/site";
import { business } from "@/content/business";
import { formatPhone, phoneUrl, whatsappUrl } from "@/lib/links";

// Compact contactblok voor /contact/: adres en openingstijden links, contact rechts.
// Onbekende gegevens zijn gemarkeerd en blokkeren de productiebuild (scripts/check-site.mjs).
const h2 = "font-display text-[36px] leading-tight font-medium text-brand-green";

export function ContactInfo() {
  return (
    <section aria-label="Adres en contact" className="container-page py-[clamp(64px,10vw,160px)]">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="reveal flex flex-col gap-12 lg:col-span-6">
          <div>
            <h2 id="adres" className={h2}>
              Adres
            </h2>
            <address className="mt-4 text-[17px] not-italic lg:text-[20px]">
              {business.name}
              <br />
              {business.address.value}
              <br />
              {business.city.value ? (
                `${business.city.value}, ${business.country}`
              ) : (
                <>
                  {business.country}{" "}
                  <PlaceholderText className="text-text/60">(plaats volgt)</PlaceholderText>
                </>
              )}
            </address>
            <p className="mt-3 text-[16px] text-text/75">
              <PlaceholderText>Routebeschrijving en kaartlink volgen.</PlaceholderText>
            </p>
          </div>
          <div>
            <h2 id="openingstijden" className={h2}>
              Openingstijden
            </h2>
            <p className="mt-4 text-[17px] lg:text-[20px]">
              <PlaceholderText>Volgen binnenkort.</PlaceholderText> Vraag ze tot die tijd via
              WhatsApp.
            </p>
          </div>
        </div>

        <div className="reveal lg:col-span-5 lg:col-start-8">
          <div className="bg-surface p-6 lg:p-10">
            <h2 className={h2}>Contact</h2>
            <p className="mt-4 text-[17px]">
              Boeken en vragen gaan het snelst via WhatsApp. Het bericht staat klaar; jij verstuurt het
              zelf.
            </p>
            <a
              href={whatsappUrl(bookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-petal btn-green mt-6"
            >
              WhatsApp {formatPhone(business.whatsapp.value)}
            </a>
            <p className="mt-6 text-[17px]">
              Liever bellen?{" "}
              <a
                href={phoneUrl()}
                className="font-semibold text-brand-green underline decoration-gold-accent decoration-2 underline-offset-[6px]"
              >
                {formatPhone(business.phone.value)}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
