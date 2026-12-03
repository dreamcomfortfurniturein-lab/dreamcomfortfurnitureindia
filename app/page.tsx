import AntiquityShowcase from "./antiquity-showcase";
import HeroHotspotBanner from "./hero-hotspot-banner";
import RoomCategoriesGrid from "./room-categories-grid";
import SpecialRoomsCatalog from "./special-rooms-catalog";
import CraftsmanshipAbout from "./craftsmanship-about";
import FeaturedMasterpieces from "./featured-masterpieces";
import FAQAccordion from "./faq-accordion";
import FurnitureBudgetEstimator from "./earnings-calculator";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-[#FBFBFA] text-[#111111] overflow-hidden">
      {/* TOP VISAKHAPATNAM PHYSICAL SHOWROOM NOTICE */}
      <div className="bg-gradient-to-r from-[#1A3A2A] via-[#11271C] to-[#1A3A2A] border-b border-[#D4AF37]/40 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-2.5 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm text-[#FDFAF3]">
            <span className="shrink-0 text-base">📍</span>
            <p className="leading-snug">
              Visit our partner showroom in Visakhapatnam at{" "}
              <strong className="text-[#D4AF37]">
                Sky Limits Furniture (Railway New Colony, Visakhapatnam)
              </strong>{" "}
              to inspect furniture in person — Call/WhatsApp{" "}
              <strong className="text-[#D4AF37]">Pranay</strong> at{" "}
              <a
                href="tel:+919347965863"
                className="underline decoration-[#D4AF37]/60 hover:text-[#D4AF37] font-bold"
              >
                9347965863
              </a>
              .
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://wa.me/919347965863?text=Hi%20Pranay,%20I%20would%20like%20to%20visit%20Sky%20Limits%20Furniture%20(Railway%20New%20Colony,%20Visakhapatnam)%20to%20inspect%20furniture."
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-colors whitespace-nowrap"
            >
              💬 WhatsApp Pranay
            </a>
            <Link
              href="/stores"
              className="px-3.5 py-1.5 rounded-full bg-[#D4AF37] hover:bg-[#B38F24] text-[#111111] text-[11px] font-bold transition-colors whitespace-nowrap"
            >
              Showroom Details →
            </Link>
          </div>
        </div>
      </div>

      {/* 1. ANTIQUITY BOT: DYNAMIC LANDMARK HERO & REGIONAL ANTIQUITY SHOWCASE */}
      <AntiquityShowcase />

      {/* 2. ARCHITECTURAL LIVING ROOM HERO WITH INTERACTIVE HOTSPOT PINS */}
      <HeroHotspotBanner />

      {/* 🎄 CHRISTMAS FESTIVE OFFERS SECTION */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#0d2a0d 0%,#1a0505 50%,#0d2a0d 100%)" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-3xl mx-auto space-y-5 relative">
          <div className="flex items-center justify-center gap-3 text-4xl">
            <span>🎄</span><span>❄️</span><span>🎄</span>
          </div>
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border"
            style={{ background: "rgba(212,175,55,0.15)", borderColor: "rgba(212,175,55,0.4)", color: "#D4AF37" }}
          >
            Festive Season 2026
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black leading-tight" style={{ color: "#FDFAF3" }}>
            🎁 Christmas Offers Coming Soon!
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#c8c0a8" }}>
            Exclusive festive deals on luxury sofas and handcrafted furniture at our{" "}
            <strong style={{ color: "#D4AF37" }}>Visakhapatnam showrooms</strong>. Visit{" "}
            <strong style={{ color: "#D4AF37" }}>Railway New Colony</strong> &amp;{" "}
            <strong style={{ color: "#D4AF37" }}>Madhurawada</strong> — walk in and experience the magic
            of solid wood craftsmanship, gifted with the warmth of the holidays.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/stores"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-sm shadow-xl transition-all"
              style={{ background: "#D4AF37", color: "#111111" }}
            >
              Visit Our Showrooms →
            </Link>
            <a
              href="https://wa.me/919347965863?text=Hi,%20I%20want%20to%20know%20about%20your%20Christmas%20furniture%20offers."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
              style={{ background: "#166534", color: "#fff" }}
            >
              💬 WhatsApp for Offers
            </a>
          </div>
        </div>
      </section>

      {/* 3. ROOM CATEGORIES GRID (LIVING, BEDROOM, DINING & BAR, HOME OFFICE) */}
      <RoomCategoriesGrid />

      {/* 4. DEDICATED SPECIAL ROOMS (MATERIAL ISOLATION & REGIONAL HUBS) */}
      <SpecialRoomsCatalog />

      {/* 4. CURATED GALLERY & ABOUT OUR STORY (MADE-IN-INDIA CRAFTSMANSHIP) */}
      <CraftsmanshipAbout />

      {/* 4. FEATURED SOLID WOOD MASTERPIECES */}
      <FeaturedMasterpieces />

      {/* 5. TRANSPARENT WORKSHOP PRICING & ESTIMATOR */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-200/80">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#1A3A2A] block mb-2">
            DIRECT WORKSHOP ESTIMATOR
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111]">
            Transparent Woodwork Pricing
          </h2>
          <p className="text-[#555555] text-sm mt-2">
            Calculate estimated savings by ordering 100% solid timber direct from our certified solar-kiln workshop without retail showroom markups.
          </p>
        </div>
        <div className="bg-white rounded-3xl p-4 sm:p-8 border border-stone-200 shadow-xl">
          <FurnitureBudgetEstimator />
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS (ACCORDION) */}
      <div id="queries">
        <FAQAccordion />
      </div>

      {/* 7. SHOWROOM EXPERIENCE & ARCHITECTURAL CONSULTATION BANNER */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#1A3A2A] via-[#111812] to-[#1A3A2A] text-white border-t border-[#D4AF37]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold tracking-wider uppercase">
            Railway New Colony &amp; Madhurawada · Visakhapatnam
          </span>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-[#FBFBFA] leading-tight">
            Ready to Furnish Your Dream Residence?
          </h2>

          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Dream Comfort Furniture India is your online handcrafted catalog — visit our partner showroom in
            Visakhapatnam at <strong className="text-[#D4AF37]">Sky Limits Furniture (Railway New Colony, Visakhapatnam)</strong>{" "}
            to inspect solid CP Teak and Sheesham furniture in person and place local orders, or Call/WhatsApp{" "}
            <strong className="text-[#D4AF37]">Pranay</strong> at{" "}
            <strong className="text-white">9347965863</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#B38F24] text-[#111111] font-bold text-sm shadow-xl transition-all"
            >
              Explore Full Furniture Catalog →
            </Link>
            <a
              href="https://wa.me/919347965863?text=Hi%20Pranay,%20I%20would%20like%20to%20visit%20Sky%20Limits%20Furniture%20(Railway%20New%20Colony,%20Visakhapatnam)."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>💬</span>
              <span>WhatsApp Pranay (+91 93479 65863)</span>
            </a>
            <Link
              href="/stores"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-stone-500 hover:border-white text-white font-medium text-sm transition-all"
            >
              Showroom Locations &amp; Directions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
