import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legalPageTitle } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalPageTitle("marketing-consent"),
  description:
    "What it means to agree to receive Pilates Space news, promotions and offers by email, SMS and push notifications. This consent is entirely optional.",
  alternates: { canonical: "/marketing-consent" },
};

export default function Page() {
  return <LegalPage slug="marketing-consent" />;
}
