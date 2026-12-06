import type { ScheduleItem } from "@/lib/static-schedule";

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
  weekday: number; // 1 = Monday … 6 = Saturday
  items: ScheduleItem[];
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

export const privateBookingPhone = "+357 95505556";
export const contactPhoneHref = "tel:+35795505556";
export const whatsappHref = "https://wa.me/35795505556";
export const instagramHref =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "https://www.instagram.com/pilatespace/";
export const studioMapsHref =
  "https://www.google.com/maps/search/?api=1&query=Pilates+Space+Limassol";
export const studioMapsEmbedSrc =
  "https://www.google.com/maps?q=Pilates%20Space%20Limassol&output=embed";

/** "07:05": plain text, no Date or timezone, so the server and the browser print the same. */
export function formatClockTime(hour: number, minute: number) {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function getScheduleHeading() {
  return "Reformer Pilates & Stretching";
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
