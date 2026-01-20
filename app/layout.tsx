import type { Metadata } from "next";
import { Playfair_Display, Cinzel, Lato, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "AR CATERING | Modern Royalty",
  description: "A Legacy of Flavour. A Future of Fortune. Join our Luxury Biryani Franchise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cinzel.variable} ${lato.variable} ${montserrat.variable} antialiased bg-ivory text-charcoal font-sans overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
