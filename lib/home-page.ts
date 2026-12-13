import type { StaticScheduleItem } from "@/lib/static-schedule";

export type Mode = "group" | "private";

export type PriceCard = {
  id: string;
  label?: string;
  title: string;
  price: string;
  unitPrice?: string;
  note?: string;
  mode: Mode;
};

export type HomeLiteCopy = {
  title: string;
  lead: string;
  instructors: string;
  join: string;
  group: string;
  private: string;
  pricesTitle: string;
  groupLessons: string;
  privateLessons: string;
  close: string;
  easy: string;
  phone: string;
  address: string;
  email: string;
  whatsappButton: string;
  priceCards: ReadonlyArray<{
    id: string;
    title: string;
    price: string;
    unitPrice?: string;
    note?: string;
    mode: Mode;
  }>;
};

export type TrainerCard = {
  name: string;
  image: string;
};

export type ScheduleDay = {
  key: string;
  items: StaticScheduleItem[];
};

export const trainers: TrainerCard[] = [
  { name: "Olga", image: "/wfolio/olga.jpg" },
  { name: "Svetlana", image: "/wfolio/svetlana.jpg" },
  { name: "Konstantina", image: "/wfolio/konstantina.jpg" },
  { name: "Christina", image: "/wfolio/christina.jpg" },
];

export const studioSlides = [
  "/instagram/fit-1.jpg",
  "/instagram/fit-2.jpg",
];

export const heroHighlights = [
  "Boutique studio",
  "Private coaching",
  "Small groups",
];

// Contact details come from lib/business-info.ts (the names are kept for existing imports).
export {
  PHONE_DISPLAY as privateBookingPhone,
  PHONE_HREF as contactPhoneHref,
  WHATSAPP_HREF as whatsappHref,
} from "@/lib/business-info";
export const instagramHref =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "https://www.instagram.com/pilatespace/";

export function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatLocalizedDay(value: string, locale: "ru" | "en") {
  const dtLocale = locale === "ru" ? "ru-RU" : "en-US";
  return new Intl.DateTimeFormat(dtLocale, {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function getScheduleHeading() {
  return "Reformer Pilates & Stretching";
}

export function getLocalDateKey(dateValue: string | number | Date) {
  const d = new Date(dateValue);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getTrainerName(value: string) {
  return value.split("·")[0]?.trim() || value;
}

export function getRoomName(value: string) {
  return value.split("·")[1]?.trim() || "Studio";
}

export function getRoomShortLabel(value: string) {
  const room = getRoomName(value).toLowerCase();
  const match = room.match(/room\s+([12])/);
  return match ? `Room ${match[1]}` : null;
}

export function getCardService(service: string) {
  return service === "Reformer Pilates" ? null : service;
}

export function buildPriceCards(copy: Pick<HomeLiteCopy, "priceCards" | "groupLessons" | "privateLessons">): PriceCard[] {
  return copy.priceCards.map((item) => ({
    ...item,
    label: item.mode === "group" ? copy.groupLessons : copy.privateLessons,
  }));
}
