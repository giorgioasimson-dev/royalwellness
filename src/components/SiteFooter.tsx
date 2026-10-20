import Link from "next/link";
import { bookingMessage, siteConfig } from "@/config/site";
import { business } from "@/content/business";
import { isProduction } from "@/content/treatments";
import { formatPhone, phoneUrl, whatsappUrl } from "@/lib/links";

// Blueprint "The mark, built large": het lotusblad uit het logo, groot opgebouwd uit vijf bladen.
function Lotus() {
  const petals = [
    { r: -64, fill: "#47593d" },
    { r: -32, fill: "#b49762" },
    { r: 0, fill: "#e1ac15" },
    { r: 32, fill: "#b49762" },
    { r: 64, fill: "#47593d" },
  ];
  // Eén blad: twee kwartbogen (vesica), basis onderaan in het midden.
  const petal = "M0 0 C 70 -70 70 -230 0 -300 C -70 -230 -70 -70 0 0 Z";
  return (
    <svg viewBox="-420 -320 840 330" className="h-[22svh] w-full lg:h-[34svh]" aria-hidden="true">
      {petals.map((p) => (
        <path key={p.r} d={petal} fill={p.fill} transform={`rotate(${p.r})`} />
      ))}
    </svg>
  );
}

export function SiteFooter() {
  const columns = siteConfig.nav;
  return (
    <footer className="on-dark bg-[#2c3826] pt-16 pb-[calc(96px+env(safe-area-inset-bottom))] text-ivory lg:pb-12">
      <div className="container-page">
        <Lotus />
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-12">
          {columns.map((item) => (
            <nav key={item.label} aria-label={item.label} className="lg:col-span-2">
              <Link href={item.href} className="text-[16px] font-semibold hover:text-gold-logo">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-3 flex flex-col gap-2">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-[16px] text-ivory/85 transition-colors duration-200 hover:text-gold-logo"
                      >
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          ))}
          <address className="col-span-2 flex flex-col gap-2 text-[16px] not-italic lg:col-span-4 lg:col-start-9">
            <span className="font-semibold">{business.name}</span>
            <span>{business.address.value}</span>
            <a href={whatsappUrl(bookingMessage)} target="_blank" rel="noopener noreferrer" className="hover:text-gold-logo">
              WhatsApp {formatPhone(business.whatsapp.value)}
            </a>
            <a href={phoneUrl()} className="hover:text-gold-logo">
              Bel {formatPhone(business.phone.value)}
            </a>
          </address>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-ivory/80">
            © {new Date().getFullYear()} {business.name}
            {!isProduction && " · Voorbeeldversie: prijzen, duur en teksten zijn nog niet bevestigd."}
          </p>
          <a
            href={whatsappUrl(bookingMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-petal btn-gold"
          >
            Boek je afspraak
          </a>
        </div>
      </div>
    </footer>
  );
}
