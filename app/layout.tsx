import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Goodlife Restaurant Lagos | Fine Dining Experience",
  description:
    "Experience exquisite dining at Goodlife Restaurant Lagos. Contemporary African cuisine, craft cocktails, and an unforgettable atmosphere. Part of SRS Collection.",
  keywords: "Goodlife Restaurant, Lagos fine dining, SRS Collection, Nigerian cuisine, luxury restaurant Lagos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}