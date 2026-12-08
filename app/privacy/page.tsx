import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legalPageTitle } from "@/lib/legal";

export const metadata: Metadata = {
  title: legalPageTitle("privacy"),
  description:
    "How Risum Cyprus Limited, operating the Pilates Space studio, processes the personal data of studio clients and app users, and how to contact us about your data.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage slug="privacy" />;
}
