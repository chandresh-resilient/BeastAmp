import type { Metadata } from "next";
import { Inter, Chakra_Petch, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingThemeSwitcher from "@/components/FloatingThemeSwitcher";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BRAND } from "@/data/productData";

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
  metadataBase: new URL(BRAND.siteUrl),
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BRAND.siteUrl,
    siteName: `${BRAND.name}${BRAND.tm}`,
    title: "BEAST AMP™ Pre-Workout | Blueberry Blast™ — Energy, Focus, Power, Endurance",
    description:
      "High-performance, transparent-label pre-workout formula. 30 Servings, 0 mg Added Sugar. Official site & QR product verification at beastamp.in.",
    images: [
      {
        url: "/images/beastamp-tub.jpeg",
        alt: "BEAST AMP Pre-Workout Blueberry Blast 300 g Tub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BEAST AMP™ Pre-Workout | Blueberry Blast™",
    description:
      "Transparent-label pre-workout formula & QR authenticity verification at beastamp.in.",
    images: ["/images/beastamp-tub.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="lava"
      suppressHydrationWarning
      className={`${inter.variable} ${chakra.variable} ${jetbrains.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('beastamp-theme');if(t==='lava'||t==='apex'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-main)] text-slate-100 font-sans overflow-x-hidden">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
