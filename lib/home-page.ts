import type { ScheduleItem } from "@/lib/static-schedule";

export type Mode = "group" | "private";

export type PriceCard = {
  id: string;
  label?: string;
  /** The welcome offer: pale pink card, red label set above the title and price. */
  highlight?: boolean;
  title: string;
  price: string;
  unitPrice?: string;
  note?: string;
  mode: Mode;
};

export type HomeLiteCopy = {
  title: string;
  lead: string;
  instructorsEyebrow: string;
  instructors: string;
  join: string;
  group: string;
  private: string;
  pricesTitle: string;
  groupLessons: string;
  privateLessons: string;
  close: string;
  contactsEyebrow: string;
  easy: string;
  quickActions: string;
  phone: string;
  address: string;
  email: string;
  whatsappButton: string;
  priceCards: ReadonlyArray<{
    id: string;
    /** Overrides the group heading shown above the title (e.g. the welcome offer). */
    label?: string;
    highlight?: boolean;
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
  weekday: number; // 1 = Monday … 6 = Saturday
  items: ScheduleItem[];
};

export const trainers: TrainerCard[] = [
  { name: "Olga", image: "/wfolio/olga.jpg" },
  { name: "Svetlana", image: "/wfolio/svetlana.jpg" },
  { name: "Konstantina", image: "/wfolio/konstantina.jpg" },
  { name: "Kristina", image: "/wfolio/christina.jpg" },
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

/** "7:05": plain text, no Date or timezone, so the server and the browser print the same. */
export function formatClockTime(hour: number, minute: number) {
  return `${hour}:${String(minute).padStart(2, "0")}`;
}

export function getTrainerName(value: string) {
  return value.split("·")[0]?.trim() || value;
}

export function buildPriceCards(copy: Pick<HomeLiteCopy, "priceCards" | "groupLessons" | "privateLessons">): PriceCard[] {
  return copy.priceCards.map((item) => ({
    ...item,
    label: item.label ?? (item.mode === "group" ? copy.groupLessons : copy.privateLessons),
  }));
}
