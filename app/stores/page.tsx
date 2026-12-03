import Link from "next/link";

export const metadata = {
  title: "Showrooms & Experience Centers | Dream Comfort Furniture India – Visakhapatnam",
  description:
    "Visit Dream Comfort Furniture India's showrooms in Visakhapatnam. Railway New Colony & Madhurawada showrooms. Tied up with Sky Limits Furniture (Est. 2013). MSME Registered: UDYAM-AP-10-0152030.",
};

export default function StoresPage() {
  const showrooms = [
    {
      id: 1,
      name: "Railway New Colony Showroom",
      address:
        "Opposite HDFC Bank, Above ORA Motors Showroom, Railway New Colony, Visakhapatnam, Andhra Pradesh",
      phone: "9347965863",
      timings: "10:00 AM – 9:00 PM (All 7 Days Open)",
      waMsg:
        "Hi Pranay, I want to visit the Dream Comfort partner showroom at Sky Limits Furniture (Railway New Colony, Visakhapatnam).",
      badge: "Flagship Partner Showroom",
    },
    {
      id: 2,
      name: "Madhurawada Showroom",
      address: "Madhurawada, Visakhapatnam, Andhra Pradesh",
      phone: "9347965863",
      timings: "10:00 AM – 9:00 PM (All 7 Days Open)",
      waMsg:
        "Hi Pranay, I want to visit the Dream Comfort showroom at Madhurawada, Visakhapatnam.",
      badge: "Now Open",
    },
  ];

  return (
    <main className="bg-navy-900 text-sand-100 min-h-screen py-16 px-4 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">
            Experience Centers &amp; Showrooms
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-sand-100">
            Visit Us in Visakhapatnam
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Touch and feel genuine seasoned Sheesham and solid CP Teak collections in person. Inspect joinery quality,
            try our ergonomic recliners, and consult our master craftsmen for custom bespoke orders.
          </p>
        </div>

        {/* Sky Limits Heritage & Physical Showroom Notice */}
        <div className="glass-card p-6 rounded-2xl border border-gold/40 bg-gradient-to-br from-navy-950 to-navy-900 flex flex-col sm:flex-row items-center gap-5">
          <span className="text-5xl shrink-0">🏡</span>
          <div>
            <p className="font-display text-xl font-bold text-sand-100">
              Dream Comfort Partner Showroom — Sky Limits Furniture (Est. 2013)
            </p>
            <p className="text-xs sm:text-sm text-gold font-semibold mt-1">
              Visit our partner showroom in Visakhapatnam at Sky Limits Furniture (Railway New Colony, Visakhapatnam) to inspect furniture in person — Call/WhatsApp Pranay at 9347965863.
            </p>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Dream Comfort Furniture India is our primary online catalog &amp; custom woodwork brand, partnered with{" "}
              <strong className="text-gold">Sky Limits Furniture</strong> as our Visakhapatnam physical showroom location
              for in-person timber inspection, finish selection, and local orders.
            </p>
          </div>
        </div>

        {/* 🎄 Christmas Festive Banner */}
        <div
          className="rounded-2xl p-5 text-center border"
          style={{
            background: "linear-gradient(90deg,#0d2a0d,#8b0000 50%,#0d2a0d)",
            borderColor: "rgba(212,175,55,0.4)",
            color: "#fdf6e3",
          }}
        >
          <span className="text-2xl">🎄</span>{" "}
          <strong style={{ color: "#D4AF37" }}>Christmas Offers Coming Soon!</strong>{" "}
          Exclusive festive deals on luxury sofas &amp; handcrafted furniture at our Visakhapatnam showrooms. Walk in &amp; experience the magic!
          {" "}<span className="text-2xl">❄️</span>
        </div>

        {/* Two Showroom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {showrooms.map((s) => (
            <div
              key={s.id}
              className="glass-card p-7 rounded-3xl border-2 border-gold/50 shadow-2xl bg-gradient-to-b from-navy-900/90 to-navy-950/95 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {s.badge}
                </span>
                <span className="text-xs text-gold font-semibold">Sky Limits Furniture</span>
              </div>

              <div>
                <h2 className="font-display font-bold text-2xl text-sand-100">{s.name}</h2>
                <p className="text-sm text-slate-300 mt-2 flex items-start gap-2">
                  <span className="text-gold text-base">📍</span>
                  <span>{s.address}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-700/60 text-xs">
                <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-700 space-y-1">
                  <span className="text-slate-400 block font-medium">📞 Direct Helpline (Pranay):</span>
                  <div className="flex items-center gap-2 text-gold font-bold text-sm flex-wrap">
                    <a href={`tel:+91${s.phone}`} className="hover:underline">+91 {s.phone}</a>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-700 space-y-1">
                  <span className="text-slate-400 block font-medium">🕒 Visiting Hours:</span>
                  <span className="text-sand-100 font-bold text-sm block">{s.timings}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/91${s.phone}?text=${encodeURIComponent(s.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg flex items-center gap-2"
                >
                  💬 WhatsApp Showroom
                </a>
                <a
                  href={`tel:+91${s.phone}`}
                  className="px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-dark text-navy-900 font-bold text-xs transition-all shadow-lg shadow-gold/20 flex items-center gap-2"
                >
                  📞 Call Showroom
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* MSME Badge */}
        <div className="glass-card p-6 rounded-2xl border border-emerald-700/50 bg-gradient-to-r from-[#061a06] via-navy-900 to-[#061a06] flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <span className="text-4xl shrink-0">🏛️</span>
          <div>
            <p className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
              Officially Registered &amp; Verified under Udyam MSME
            </p>
            <p className="font-mono text-xl font-black text-emerald-400 mt-1 tracking-widest">
              UDYAM-AP-10-0152030
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Government of India — Ministry of MSME — Andhra Pradesh
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="glass-card p-8 rounded-2xl border border-gold/30 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-sand-100">
            Looking for Custom Woodwork or Interior Furnishing?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Schedule a personal gallery walkthrough with our master craftsmen or order bespoke solid wood furniture
            delivered to any pin code across India.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <Link
              href="/products"
              className="px-6 py-3 rounded-xl gold-gradient-bg text-navy-900 font-bold text-xs sm:text-sm hover:brightness-110 shadow"
            >
              Browse Catalog Online →
            </Link>
            <a
              href="https://wa.me/919347965863?text=Hi%20Pranay,%20I%20want%20to%20schedule%20a%20private%20furniture%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl border border-emerald-500/50 text-emerald-400 hover:bg-emerald-950/40 font-semibold text-xs sm:text-sm transition-colors"
            >
              💬 WhatsApp Pranay: 9347965863
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
