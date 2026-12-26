import type { Metadata } from "next";
import { Inter, Chakra_Petch, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BEAST AMP™ Pre-Workout | Blueberry Blast™ — Energy, Focus, Power, Endurance",
  description:
    "BEAST AMP™ is a high-performance, transparent-label pre-workout formula with 3 g Beta-Alanine, 2 g Creatine Monohydrate, 2 g L-Arginine, 1 g L-Citrulline Malate, 200 mg Caffeine & 14 mg Vitamin B3. 30 Servings, 0 mg Added Sugar. Manufactured by NutrigenX (FSSAI: 22726669000406).",
  keywords: [
    "BEAST AMP",
    "BEAST AMP Pre-Workout",
    "Blueberry Blast Pre-Workout",
    "Sports Nutrition India",
    "Transparent Label Pre-Workout",
    "NutrigenX",
    "Verify BEAST AMP",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${chakra.variable} ${jetbrains.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#050810] text-slate-100 font-sans overflow-x-hidden">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
