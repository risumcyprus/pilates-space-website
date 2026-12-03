import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";
import { LOCALES, parseVerifiedDocument, type LegalDocumentData } from "@/lib/legal";

/**
 * Promotions are published from content/promotions/<name>.<locale>.md, with the
 * same Markdown and checks as the legal documents but no front matter.
 * See content/promotions/README.md.
 */

const contentDir = path.join(process.cwd(), "content", "promotions");
const FILE_NAME = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.(en|ru)\.md$/;

/** Names of all promotions. Throws on a badly named file or a missing language. */
export function listPromotions(): string[] {
  if (!fs.existsSync(contentDir)) return [];

  const files = fs.readdirSync(contentDir).filter((file) => file !== "README.md");
  const names = new Set<string>();
  for (const file of files) {
    const match = file.match(FILE_NAME);
    if (!match) {
      throw new Error(
        `[promotions] ${file}: file name must be <name>.en.md or <name>.ru.md, ` +
          "with only lowercase letters, digits and single hyphens in <name>",
      );
    }
    names.add(match[1]);
  }

  for (const name of names) {
    for (const locale of LOCALES) {
      const file = `${name}.${locale}.md`;
      if (!files.includes(file)) throw new Error(`[promotions] missing language file content/promotions/${file}`);
    }
  }

  return [...names].sort();
}

/** Both languages of a promotion, or null if there is no promotion with this name. */
export function loadPromotion(name: string): Record<Locale, LegalDocumentData> | null {
  if (!listPromotions().includes(name)) return null;

  const documents = {} as Record<Locale, LegalDocumentData>;
  for (const locale of LOCALES) {
    const file = `${name}.${locale}.md`;
    const source = fs.readFileSync(path.join(contentDir, file), "utf8").replace(/\r\n/g, "\n");
    documents[locale] = parseVerifiedDocument(source, `promotions/${file}`, locale);
  }
  return documents;
}
