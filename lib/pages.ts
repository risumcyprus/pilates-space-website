import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";
import { LOCALES, parseVerifiedDocument, type LegalDocumentData } from "@/lib/legal";

/**
 * Standalone information pages, published from content/pages/<name>.<locale>.md with the
 * same Markdown and checks as the legal documents and promotions, but no front matter and
 * no footer link. Each page has its own route in app/<name>/page.tsx.
 *
 * delete-account — the account deletion page whose address goes into the Google Play
 * Data safety form (decision 7 Dec 2026). Its text follows the app's deletion screen and
 * Privacy Policy sections 9–10; change it together with them.
 */

export const PAGE_NAMES = ["delete-account"] as const;
export type PageName = (typeof PAGE_NAMES)[number];

const contentDir = path.join(process.cwd(), "content", "pages");

/** Both languages of a page. Throws at build time if a file is missing or malformed. */
export function loadPage(name: PageName): Record<Locale, LegalDocumentData> {
  const documents = {} as Record<Locale, LegalDocumentData>;
  for (const locale of LOCALES) {
    const file = `${name}.${locale}.md`;
    const source = fs.readFileSync(path.join(contentDir, file), "utf8").replace(/\r\n/g, "\n");
    documents[locale] = parseVerifiedDocument(source, `pages/${file}`, locale);
  }
  return documents;
}
