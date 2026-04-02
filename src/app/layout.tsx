import type { Metadata } from "next";
import { Playfair_Display_SC, Karla } from "next/font/google";
import "./globals.css";

const playfairDisplaySC = Playfair_Display_SC({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "U Kocoura | Traditional Czech Restaurant in Prague",
  description:
    "U Kocoura is a beloved traditional Czech pub in Prague serving authentic smoked meats, dumplings, local cheeses, and perfectly chilled Czech beer. Visit us in Mala Strana.",
  keywords:
    "Czech food, Prague restaurant, smoked meat, dumplings, beer, traditional Czech cuisine, Mala Strana, U Kocoura",
  openGraph: {
    title: "U Kocoura | Traditional Czech Restaurant in Prague",
    description:
      "Authentic Czech cuisine in the heart of Prague - smoked meats, dumplings, local cheeses, and cold Czech beer.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: [{ url: "/u-kocoura-mark.svg", type: "image/svg+xml" }],
    shortcut: "/u-kocoura-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplaySC.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#1A1209] text-[#F5E6D0]">{children}</body>
    </html>
  );
}
