"use client";

import { useState } from "react";

export default function ChristmasBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      className="relative w-full overflow-hidden py-3 px-4 text-center text-sm font-semibold"
      style={{
        background: "linear-gradient(90deg, #0d2a0d 0%, #8b0000 40%, #0d2a0d 100%)",
        borderBottom: "1px solid rgba(212,175,55,0.4)",
        color: "#fdf6e3",
      }}
    >
      {/* Subtle sparkle dots */}
      <span
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 relative">
        <span className="text-lg">🎄</span>
        <span>
          <strong style={{ color: "#D4AF37" }}>Christmas Offers Coming Soon!</strong>{" "}
          Exclusive festive deals on luxury sofas &amp; handcrafted furniture at our{" "}
          <strong>Visakhapatnam showrooms</strong>. Visit us at Railway New Colony &amp; Madhurawada!
        </span>
        <span className="text-lg">❄️</span>
      </div>

      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss Christmas banner"
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition text-sm"
        style={{ color: "#fdf6e3" }}
      >
        ✕
      </button>
    </div>
  );
}
