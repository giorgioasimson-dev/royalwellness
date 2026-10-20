import { bookingMessage } from "@/config/site";
import { whatsappUrl } from "@/lib/links";

// Zwevende WhatsApp-knop rechtsonder (desktop). Op mobiel en tablet doet de vaste actiebalk dit al.
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(bookingMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-petal btn-gold fixed right-6 bottom-6 z-30 hidden shadow-[0_8px_24px_rgba(37,41,37,0.25)] lg:inline-flex"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path
          d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.6 7.4c.3-.5.6-.5.9-.5h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .5-.1 1.3-.6 1.7-.5.5-1.4.8-2.3.6-1.4-.3-3-1.2-4.3-2.5S8.2 11.4 7.9 10c-.2-.9 0-1.9.7-2.6z"
          fill="currentColor"
        />
      </svg>
      Boek via WhatsApp
    </a>
  );
}
