import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
