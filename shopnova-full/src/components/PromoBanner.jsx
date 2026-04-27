import React from "react";

export default function PromoBanner() {
  return (
    <section className="max-w-6xl mx-auto px-6 mb-16">
      <div className="rounded-2xl px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-8"
        style={{ background: "linear-gradient(120deg, #1a1200 0%, #3d2e00 50%, #6b5000 100%)" }}>
        <div>
          <p className="text-[#e8c97a] text-xs font-semibold tracking-[0.25em] uppercase mb-3">Limited Time</p>
          <h2 className="font-playfair text-4xl mb-2">Up to 50% Off</h2>
          <p className="text-[#a09050] text-[15px]">On selected products. Ends at midnight.</p>
        </div>
        <div className="flex gap-4">
          {[["12", "Hours"], ["48", "Minutes"], ["30", "Seconds"]].map(([val, label]) => (
            <div key={label} className="bg-black/30 rounded-xl px-6 py-3 border border-[#e8c97a]/20 text-center">
              <p className="text-[#e8c97a] text-3xl font-bold font-playfair">{val}</p>
              <p className="text-[#a09050] text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
        <button className="bg-[#e8c97a] text-[#0a0a0a] font-bold text-base px-10 py-4 rounded hover:bg-[#d4b055] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 whitespace-nowrap">Claim Deal</button>
      </div>
    </section>
  );
}
