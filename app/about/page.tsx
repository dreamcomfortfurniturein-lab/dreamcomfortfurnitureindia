import Link from "next/link";

export const metadata = {
  title: "About Us | Dream Comfort Furniture India – Visakhapatnam",
  description:
    "Dream Comfort Furniture India – Officially registered under Udyam MSME (UDYAM-AP-10-0152030). Tied up with Sky Limits Furniture, serving Visakhapatnam since 2013. Visit our Railway New Colony & Madhurawada showrooms.",
};

export default function AboutPage() {
  return (
    <main className="bg-navy-900 text-sand-100 min-h-screen py-16 px-4 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Hero Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">
            Our Heritage &amp; Craftsmanship
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-sand-100">
            Solid Hardwood Artistry,<br className="hidden sm:block" /> Direct from Workshop
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Dream Comfort Furniture India was founded in Visakhapatnam with a singular mission: to bring
            authentic, heirloom-quality solid Sheesham and CP Teak furniture directly to Indian homes — no
            inflated showroom markups, no middlemen.
          </p>
          <p className="text-sm sm:text-base text-gold font-semibold italic">
            &ldquo;Where dreams meet comfort.&rdquo;
          </p>
        </div>

        {/* MSME Udyam Trust Badge */}
        <div className="glass-card p-6 rounded-2xl border border-emerald-700/50 bg-gradient-to-r from-[#061a06] via-navy-900 to-[#061a06] flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <span className="text-5xl shrink-0">🏛️</span>
          <div>
            <p className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
              Officially Registered &amp; Verified under Udyam MSME
            </p>
            <p className="font-mono text-lg font-black text-emerald-400 mt-1 tracking-widest">
              UDYAM-AP-10-0152030
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Government of India — Ministry of MSME — Andhra Pradesh
            </p>
          </div>
        </div>

        {/* Sky Limits Furniture Legacy */}
        <div className="glass-card p-7 rounded-2xl border border-gold/30 bg-gradient-to-br from-navy-950 to-navy-900 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏡</span>
            <div>
              <h2 className="font-display text-2xl font-bold text-sand-100">Sky Limits Furniture</h2>
              <span className="text-xs text-gold font-bold uppercase tracking-widest">
                Established 2013 · Visakhapatnam, Andhra Pradesh
              </span>
            </div>
          </div>
          <p className="text-sm text-gold font-semibold leading-relaxed">
            Visit our partner showroom in Visakhapatnam at Sky Limits Furniture (Railway New Colony, Visakhapatnam) to inspect furniture in person — Call/WhatsApp Pranay at 9347965863.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            Dream Comfort Furniture India serves as our primary online showroom and bespoke manufacturing brand, with{" "}
            <strong className="text-sand-100">Sky Limits Furniture</strong> (serving Visakhapatnam since{" "}
            <strong className="text-gold">2013</strong>) as our Visakhapatnam physical showroom location for in-person
            viewing, timber quality inspection, and local orders.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            Walk into either of our Visakhapatnam showrooms to touch and feel the wood grain, inspect joinery quality, and
            consult our master craftsmen for bespoke custom orders.
          </p>
        </div>

        {/* Two Visakhapatnam Showrooms */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-sand-100 text-center">
            Visit Us in Visakhapatnam
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Showroom 1 */}
            <div className="glass-card p-6 rounded-2xl border border-gold/40 space-y-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Now Open
              </span>
              <h3 className="font-display text-xl font-bold text-sand-100">
                Railway New Colony Showroom
              </h3>
              <p className="text-xs text-slate-300 flex items-start gap-2">
                <span className="text-gold">📍</span>
                Opposite HDFC Bank, Above ORA Motors Showroom, Railway New Colony, Visakhapatnam, Andhra Pradesh
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <span className="text-gold">🕒</span> 10:00 AM – 9:00 PM (All 7 Days)
              </p>
              <a
                href="https://wa.me/919347965863?text=Hi%20Pranay,%20I%20want%20to%20visit%20the%20Railway%20New%20Colony%20showroom."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all"
              >
                💬 WhatsApp Pranay (9347965863)
              </a>
            </div>

            {/* Showroom 2 */}
            <div className="glass-card p-6 rounded-2xl border border-gold/40 space-y-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Now Open
              </span>
              <h3 className="font-display text-xl font-bold text-sand-100">
                Madhurawada Showroom
              </h3>
              <p className="text-xs text-slate-300 flex items-start gap-2">
                <span className="text-gold">📍</span>
                Madhurawada, Visakhapatnam, Andhra Pradesh
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <span className="text-gold">🕒</span> 10:00 AM – 9:00 PM (All 7 Days)
              </p>
              <a
                href="https://wa.me/919347965863?text=Hi,%20I%20want%20to%20visit%20the%20Madhurawada%20showroom."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all"
              >
                💬 WhatsApp for Directions
              </a>
            </div>
          </div>
        </div>

        {/* 🎄 Christmas Festive Promo */}
        <div
          className="rounded-2xl p-7 text-center space-y-4 border"
          style={{
            background: "linear-gradient(135deg, #0d2a0d, #5a0000, #0d2a0d)",
            borderColor: "rgba(212,175,55,0.4)",
          }}
        >
          <div className="text-4xl">🎄</div>
          <h2 className="font-display text-2xl font-bold text-white">
            Christmas Offers Coming Soon!
          </h2>
          <p className="text-sm text-stone-300 max-w-xl mx-auto">
            Exclusive festive deals on luxury sofas and handcrafted furniture at our Visakhapatnam showrooms this Christmas season.
            Walk in and experience the magic of solid wood craftsmanship — gifted with the warmth of the holidays.
          </p>
          <Link
            href="/stores"
            className="inline-block px-6 py-3 rounded-xl font-bold text-sm"
            style={{ background: "#D4AF37", color: "#111" }}
          >
            Visit Our Showrooms →
          </Link>
        </div>

        {/* 3 Craft Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-2xl border border-navy-700 space-y-3 text-center">
            <span className="text-4xl block">🌲</span>
            <h3 className="font-display font-bold text-lg text-sand-100">100% Solid CP Teak &amp; Sheesham</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Zero particle board, plywood, or synthetic MDF. Genuine heartwood seasoned through 45-day solar kilns
              for permanent dimensional stability.
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-navy-700 space-y-3 text-center">
            <span className="text-4xl block">🔨</span>
            <h3 className="font-display font-bold text-lg text-sand-100">Master Carpenter Joinery</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Traditional mortise-and-tenon interlocking joints, hand-carved floral inlays, and precision German Blum
              hydraulic gas-lift hardware.
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-navy-700 space-y-3 text-center">
            <span className="text-4xl block">🛡️</span>
            <h3 className="font-display font-bold text-lg text-sand-100">5-year body & foam guarantee</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every timber piece undergoes vacuum pressure treatment with eco-friendly wood preservatives against borers
              and tropical humidity.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="glass-card p-8 rounded-2xl border border-gold/30 text-center space-y-6 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-sand-100">
            Experience Our Handcrafted Collections
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Visit our Visakhapatnam showrooms (Railway New Colony or Madhurawada), or consult with our master artisans
            to custom build your living, dining, or bedroom suite.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/products"
              className="px-6 py-3 rounded-xl gold-gradient-bg text-navy-900 font-bold text-xs sm:text-sm hover:brightness-110 shadow"
            >
              Browse Furniture Catalog →
            </Link>
            <Link
              href="/stores"
              className="px-6 py-3 rounded-xl border border-gold/40 text-sand-100 hover:border-gold font-semibold text-xs sm:text-sm transition-colors"
            >
              Showroom Locations &amp; Timings
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
