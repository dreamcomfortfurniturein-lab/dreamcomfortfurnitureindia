import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import CartDrawer from "./cart-drawer";
import LuxuryHeader from "./luxury-header";
import LuxuryFooter from "./luxury-footer";
import DesignAssistantWidget from "./design-assistant-widget";
import ChristmasSnowfall from "./christmas-snowfall";
import ChristmasMusicPlayer from "./christmas-music-player";
import ChristmasBanner from "./christmas-banner";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700", "800", "900"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Dream Comfort Furniture India | Handcrafted Solid Wood Luxury Furniture",
  description:
    "India's premier solid Sheesham & CP Teak furniture workshop. Discover hand-carved maharaja sofas, solid teak hydraulic beds, dining suites, and custom woodwork with 10-year anti-termite guarantee.",
  other: {
    "google-adsense-account": "ca-pub-7132015137354089",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />

              <meta charset="utf-8" />
        </head>
      <body
        className={`${fraunces.variable} ${inter.variable} font-body bg-[#FBFBFA] text-[#111111] min-h-screen flex flex-col antialiased selection:bg-[#D4AF37] selection:text-white`}
      >
        <CartProvider>
          {/* Entrance Banner with Udyam badge and business connection message */}
          <div className="flex items-center justify-between bg-gray-100 p-2 text-sm">
            <img src="/assets/udyam-badge.png" alt="Udyam Registration" className="h-6" />
            <span>We connect with other businesses only with DreamComfortFurniture in India.</span>
          </div>
          {/* 🎄 Festive Christmas Banner */}
          <ChristmasBanner />

          {/* Modern Luxury Header & Navigation */}
          <LuxuryHeader />

          {/* Page Content */}
          <div className="flex-1">{children}</div>

          {/* Cart Drawer Modal */}
          <CartDrawer />

          {/* Modern Indian Luxury Dark Footer */}
          <LuxuryFooter />

          {/* Interactive Special Rooms Design Assistant */}
          <DesignAssistantWidget />

          {/* 🎄 Christmas Snowfall (pointer-events:none canvas overlay) */}
          <ChristmasSnowfall />

          {/* 🎵 Christmas Music Player (floating widget) */}
          <ChristmasMusicPlayer />
        </CartProvider>
      </body>
    </html>
  );
}