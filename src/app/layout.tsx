import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MH Engineering Corporation | Leading Infrastructure & Engineering Solutions",
  description:
    "MH Engineering Corporation delivers world-class civil infrastructure, structural design, mechanical engineering, and construction services globally with precision and safety.",
  keywords: [
    "MH Engineering",
    "Engineering Corporation",
    "Civil Infrastructure",
    "Structural Design",
    "Mechanical Engineering",
    "Industrial Construction",
  ],
  authors: [{ name: "MH Engineering Corporation" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <main style={{ flex: 1, paddingTop: "var(--navbar-height)" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
