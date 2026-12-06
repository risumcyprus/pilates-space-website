import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legalPageTitle } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalPageTitle("waiver"),
  description:
    "The risks of exercise at the Pilates Space studio in Limassol, and the waiver you sign once in the app before your first class booking.",
  alternates: { canonical: "/waiver" },
};

export default function Page() {
  return <LegalPage slug="waiver" />;
}
