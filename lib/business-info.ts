// The studio's name, address, phone, WhatsApp, Maps link and opening hours, confirmed by Maxim
// (Task 4, Part 2). Every component and the structured data read them from here: do not write
// these details anywhere else. The legal texts (content/legal/*) are separate and not changed here.

export const BUSINESS_NAME = "Pilates Space";

/** The site's address (no trailing slash): metadataBase, sitemap and structured data. */
export const SITE_URL = "https://www.pilatesspace.cy";

/** The address in parts (structured data); the strings below are built from them. */
export const ADDRESS = {
  street: "Kolonakiou 58",
  floor: "1st floor",
  area: "Agios Athanasios",
  city: "Limassol",
  postcode: "4103",
  country: "CY",
} as const;

const CITY_AND_POSTCODE = `${ADDRESS.city} ${ADDRESS.postcode}`;

/** Exactly as confirmed: "Kolonakiou 58, 1st floor, Agios Athanasios, Limassol 4103". */
export const BUSINESS_ADDRESS = [ADDRESS.street, ADDRESS.floor, ADDRESS.area, CITY_AND_POSTCODE].join(
  ", ",
);

export const PHONE_DISPLAY = "+357 95 505556";
export const PHONE_E164 = "+35795505556";
export const PHONE_HREF = `tel:${PHONE_E164}`;
export const WHATSAPP_HREF = "https://wa.me/35795505556";

/** The Google Maps business profile's own link (used for every Directions / Open map button). */
export const DIRECTIONS_HREF = "https://maps.app.goo.gl/5GjhZak5GXJuxfJu6";

/** Short Maps links can't be embedded, so the map picture searches for the full address instead. */
export const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  [BUSINESS_NAME, ADDRESS.street, ADDRESS.area, CITY_AND_POSTCODE].join(", "),
)}&output=embed`;

/** Opening hours (schema.org day names), for the structured data; not shown on the site yet. Sunday: closed. */
export const OPENING_HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "21:00" },
  { days: ["Saturday"], opens: "08:00", closes: "17:00" },
] as const;
