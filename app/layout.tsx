import type { Metadata } from "next";
import { Manrope, Prata } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site-metadata";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const prata = Prata({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  metadataBase: new URL("https://www.pilatesspace.cy"),
  formatDetection: {
    telephone: false,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${prata.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
