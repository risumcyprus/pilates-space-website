import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legalPageTitle } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalPageTitle("informed-consent"),
  description:
    "How you tell Pilates Space about your health, confirm your informed decision to exercise and consent to the processing of your health data, in the app before your first class booking.",
  alternates: { canonical: "/informed-consent" },
};

export default function Page() {
  return <LegalPage slug="informed-consent" />;
}
