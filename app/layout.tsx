import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { NextIntlClientProvider } from "next-intl";
import TopBar from "@/components/Topbar";
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Regular, Medium, SemiBold, Bold
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nordevagency.vercel.app"),
  title: "Nordev Agency · Numérique et IA pour entreprises",
  description:
    "Sites web, applications mobiles et automatisation par l’IA pour gagner du temps et mieux travailler. Diagnostic gratuit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${poppins.variable} ${inter.variable} antialiased`}>
        <NextIntlClientProvider>
          <TopBar />
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
      <Analytics />
    </html>
  );
}
