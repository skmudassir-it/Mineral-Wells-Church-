import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mineral Wells Church | Olive Branch, MS",
  description:
    "A Christ-centered community in Olive Branch, MS, where you can belong, grow, and serve. Join us for worship, community, and life-changing ministry.",
  keywords: "church, Olive Branch MS, Christian, worship, community, ministry",
  openGraph: {
    title: "Mineral Wells Church | Olive Branch, MS",
    description:
      "A Christ-centered community where you can belong, grow, and serve.",
    url: "https://www.mineralwellschurch.org",
    siteName: "Mineral Wells Church",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
