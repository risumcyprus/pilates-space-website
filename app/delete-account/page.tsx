import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { loadPage } from "@/lib/pages";

// The address goes into the Google Play Data safety form: do not rename or remove it (CLAUDE.md).
export const metadata: Metadata = {
  title: `${loadPage("delete-account").en.title} | Pilates Space`,
  description:
    "Ask us to delete your Pilates Space account and the personal data linked to it, in the app or by email. What happens next, what we delete, and what we keep and why.",
  alternates: { canonical: "/delete-account" },
};

export default function Page() {
  return <LegalDocument documents={loadPage("delete-account")} />;
}
