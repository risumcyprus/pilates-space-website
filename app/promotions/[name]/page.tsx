import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/LegalDocument";
import { listPromotions, loadPromotion } from "@/lib/promotions";

type Props = { params: Promise<{ name: string }> };

// Only the promotions found at build time exist; any other name is "not found".
export const dynamicParams = false;

export function generateStaticParams() {
  return listPromotions().map((name) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const documents = loadPromotion((await params).name);
  if (!documents) notFound();

  return {
    title: `${documents.en.title} | Pilates Space`,
    description: `Terms of the “${documents.en.title}” promotion at Pilates Space, the Reformer Pilates studio in Limassol.`,
    // Promotion pages must never be indexed, linked from the site or added to a sitemap.
    robots: { index: false },
  };
}

export default async function Page({ params }: Props) {
  const documents = loadPromotion((await params).name);
  if (!documents) notFound();

  return <LegalDocument documents={documents} />;
}
