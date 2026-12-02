import type { Metadata } from "next";
import "./globals.css";
import { SITE_META } from "@/content";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    type: "website",
    locale: "fr_FR",
  },
  icons: {
    icon: SITE_META.favicon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased overflow-x-clip pb-[72px] md:pb-0">
        {children}
      </body>
    </html>
  );
}
