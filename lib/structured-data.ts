import {
  ADDRESS,
  BUSINESS_NAME,
  DIRECTIONS_HREF,
  OPENING_HOURS,
  PHONE_E164,
  SITE_URL,
} from "@/lib/business-info";
import { instagramHref, studioSlides } from "@/lib/home-page";

/**
 * The homepage's JSON-LD (schema.org ExerciseGym, a LocalBusiness subtype: schema.org has no
 * Pilates studio type). Every detail comes from lib/business-info.ts. Business facts only:
 * no ratings, prices or reviews. Rendered on the homepage only (app/page.tsx).
 */
export function homeLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: BUSINESS_NAME,
    url: `${SITE_URL}/`,
    image: studioSlides.map((src) => `${SITE_URL}${src}`),
    telephone: PHONE_E164,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${ADDRESS.street}, ${ADDRESS.floor}`,
      addressLocality: ADDRESS.area,
      addressRegion: ADDRESS.city,
      postalCode: ADDRESS.postcode,
      addressCountry: ADDRESS.country,
    },
    openingHoursSpecification: OPENING_HOURS.map(({ days, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...days],
      opens,
      closes,
    })),
    sameAs: [instagramHref],
    hasMap: DIRECTIONS_HREF,
  };
}
