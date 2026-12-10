// The studio's name, address, phone, WhatsApp, Maps link and opening hours, confirmed by Maxim
// (Task 4, Part 2). Every component and the structured data read them from here: do not write
// these details anywhere else. The legal texts (content/legal/*) are separate and not changed here.

export const BUSINESS_NAME = "Pilates Space";

const STREET = "Kolonakiou 58";
const FLOOR = "1st floor";
const AREA = "Agios Athanasios";
const CITY_AND_POSTCODE = "Limassol 4103";

/** Exactly as confirmed: "Kolonakiou 58, 1st floor, Agios Athanasios, Limassol 4103". */
export const BUSINESS_ADDRESS = [STREET, FLOOR, AREA, CITY_AND_POSTCODE].join(", ");

export const PHONE_DISPLAY = "+357 95 505556";
export const PHONE_HREF = "tel:+35795505556";
export const WHATSAPP_HREF = "https://wa.me/35795505556";

/** The Google Maps business profile's own link (used for every Directions / Open map button). */
export const DIRECTIONS_HREF = "https://maps.app.goo.gl/5GjhZak5GXJuxfJu6";

/** Short Maps links can't be embedded, so the map picture searches for the full address instead. */
export const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  [BUSINESS_NAME, STREET, AREA, CITY_AND_POSTCODE].join(", "),
)}&output=embed`;

/** Opening hours, for the structured data (step 3); not shown on the site yet. Sunday: closed. */
export const OPENING_HOURS = [
  { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "07:00", closes: "21:00" },
  { days: ["Sa"], opens: "08:00", closes: "17:00" },
] as const;
