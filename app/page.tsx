import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site-metadata";
import { homeLocalBusinessJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<" escaped so the JSON can never close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeLocalBusinessJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage />
    </>
  );
}
