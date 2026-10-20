import { bookingMessage } from "@/config/site";
import { phoneUrl, whatsappUrl } from "@/lib/links";

// Vaste actiebalk onderaan op mobiel. <main> krijgt daarom onderaan ruimte (zie layout).
export function MobileActionBar() {
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-30 flex gap-2 bg-brand-green px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] lg:hidden">
      <a
        href={whatsappUrl(bookingMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-petal btn-gold flex-[2]"
      >
        Boek via WhatsApp
      </a>
      <a href={phoneUrl()} className="btn-petal btn-ivory flex-1">
        Bel
      </a>
    </div>
  );
}
