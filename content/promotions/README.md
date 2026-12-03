# Promotions

## Adding a promotion

Add two files, one per language:

- `<name>.en.md`
- `<name>.ru.md`

Use only lowercase letters, digits and single hyphens in `<name>`, for example `free-class`.

The page address becomes `/promotions/<name>`. **Do not rename the files once the app links to it:** the old address would stop working.

## Format

The same as the legal documents, but without the version and date block:

```markdown
# Title

A paragraph, on a single line, with **bold** words.

## Heading

- First bullet
- Second bullet
```

- Start with exactly one `# ` title.
- Put one blank line between blocks, and no blank line between bullets.
- Nothing else is supported: no links, numbered lists, italics, images, tables or smaller headings.
- The names of legal documents (such as "Privacy Policy") become links automatically.

The browser tab shows the English title in both languages.

The build fails, naming the file, if the format is wrong, a file is badly named or a language is missing.

## Keep promotion pages unlisted

Every promotion page is marked `noindex`. Never link to one from the site or add one to a sitemap.
