import type { Metadata } from "next";
import { PricesPage } from "@/components/PricesPage";

// Every Prices button on the site (header, home hero, /welcome) links here.
export const metadata: Metadata = {
  title: "Pilates Class Prices in Limassol | Pilates Space",
  description:
    "Prices at Pilates Space in Limassol: group classes and class packs, stretching, and one-on-one and duet training.",
  alternates: { canonical: "/prices" },
};

export default function Page() {
  return <PricesPage />;
}
