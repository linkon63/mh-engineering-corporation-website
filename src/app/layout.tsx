import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { LanguageProvider } from "@/context/LanguageContext";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MH Engineering Corporation | Leading Water Treatment & Infrastructure Solutions",
  description:
    "MH Engineering Corporation is a premier engineering firm in Bangladesh specializing in Industrial ETP, WTP, STP, RO Plants, Demineralization, and custom water solutions.",
  keywords: [
    "MH Engineering Corporation",
    "ETP Plant Bangladesh",
    "WTP Plant Dhaka",
    "STP Plant MBR",
    "Reverse Osmosis Plant Bangladesh",
    "Demineralization Plant",
    "Iron Removal Plant",
    "Water Softener Dhaka",
    "Water Treatment Chemical Supplier",
  ],
  authors: [{ name: "MH Engineering Corporation" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable}`}>
      <body className="min-h-screen flex flex-col font-manrope">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pt-[136px]">
            {children}
          </main>
          <Footer />
          <WhatsAppWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}


