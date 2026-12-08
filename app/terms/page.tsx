import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legalPageTitle } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalPageTitle("terms"),
  description:
    "How classes, bookings, packages, payments and cancellations work at the Pilates Space studio in Limassol.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage slug="terms" />;
}
