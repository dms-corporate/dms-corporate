import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Nav from "./_components/Nav";
import Ticker from "./_components/Ticker";
import Footer from "./_components/Footer";
import LinnyChat from "./_components/LinnyChat";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s — DMS Corporate",
    default: "DMS Corporate — Global Leaders in Strategic Wellness",
  },
  description:
    "DMS Corporate is a diversified holding group operating across Legal, Land Survey, Engineering, Design and Mental Wellness (Denia Division).",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-ink">
        <Ticker />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <LinnyChat />
      </body>
    </html>
  );
}
