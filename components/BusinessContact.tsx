import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  DIRECTIONS_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/business-info";
import { translations, type Locale } from "@/lib/i18n";

// Tighter below 375px, so the three RU buttons fit a 360px (and 320px) screen.
const actionClass =
  "inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#e5dbcc] bg-white/72 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-zinc-700 shadow-[0_6px_18px_rgba(24,20,16,0.03)] transition hover:border-zinc-900 hover:text-zinc-900 max-[374px]:gap-1 max-[374px]:px-2 max-[374px]:tracking-[0.08em] sm:flex-none sm:px-4";

/**
 * The studio's name, address and phone, the same on every page. The address is written
 * exactly as confirmed, in Latin in both languages; only the labels are translated.
 * withActions: Call / WhatsApp / Directions buttons (left out on /welcome, which has its own).
 */
export function BusinessContact({ locale, withActions = true }: { locale: Locale; withActions?: boolean }) {
  const t = translations[locale].contacts;

  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <address className="not-italic text-sm leading-relaxed text-zinc-600">
        <p className="font-display text-lg tracking-tight text-zinc-900">{BUSINESS_NAME}</p>
        <p className="mt-1">
          <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">{t.address}</span>{" "}
          <span lang="en">{BUSINESS_ADDRESS}</span>
        </p>
        <p>
          <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">{t.phone}</span>{" "}
          <a href={PHONE_HREF} className="whitespace-nowrap hover:text-zinc-900">
            {PHONE_DISPLAY}
          </a>
        </p>
      </address>
      {withActions && (
        <div className="flex gap-2 max-[374px]:gap-1.5">
          <a href={PHONE_HREF} className={actionClass}>
            <Phone className="h-3.5 w-3.5 text-zinc-400" />
            {t.call}
          </a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className={actionClass}>
            <MessageCircle className="h-3.5 w-3.5 text-zinc-400" />
            {t.whatsapp}
          </a>
          <a href={DIRECTIONS_HREF} target="_blank" rel="noreferrer" className={actionClass}>
            <MapPin className="h-3.5 w-3.5 text-zinc-400" />
            {t.directions}
          </a>
        </div>
      )}
    </div>
  );
}
