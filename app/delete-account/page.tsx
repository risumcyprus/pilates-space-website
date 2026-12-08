import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { loadPage } from "@/lib/pages";

// The address goes into the Google Play Data safety form: do not rename or remove it (CLAUDE.md).
export const metadata: Metadata = {
  title: `${loadPage("delete-account").en.title} | Pilates Space`,
  alternates: { canonical: "/delete-account" },
};

export default function Page() {
  return <LegalDocument documents={loadPage("delete-account")} />;
}
