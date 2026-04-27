import React, { useState, useEffect, useRef } from "react";
import { FaStar } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
const slides = [
  { title: "New Season Arrivals", subtitle: "Luxury meets everyday ", cta: "Shop Now", accent: "#e8c97a", bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",},
  { title: "Summer Edit 2025", subtitle: "Bold colors, breezy fabrics and effortless elegance.", cta: "Explore Edit", accent: "#f0a86b",bg: "linear-gradient(135deg, #1e0a00 0%, #3d1a00 50%, #6b2f00 100%)", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",},
  { title: "Premium Electronics", subtitle: "Power your world with the finest tech on the market.", cta: "Discover Tech", accent: "#6ec6f5", bg: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0e3251 100%)", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",},
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const goTo = (index) => {
    setCurrent(index);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4500);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4500);
    return () => clearInterval(timerRef.current);
  }, []);

  const s = slides[current];

  return (
    <section className="relative mt-16 overflow-hidden" style={{ height: "520px", background: s.bg, transition: "background 0.7s ease" }}>
      <div className="max-w-6xl mx-auto px-14 h-full flex items-center gap-16">
        <div className="flex-1 animate-fadeIn">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase mb-4 flex items-center gap-2" style={{ color: s.accent }}>
            <FaStar className="inline-block text-sm" />Featured Collection</p>
              <h1 className="font-playfair text-5xl leading-tight mb-4 text-[#f5f5f0]">{s.title}</h1>
              <p className="text-[#a0a09a] text-base mb-8 leading-relaxed max-w-md">{s.subtitle}</p>
              <button className="px-9 py-3.5 flex items-center rounded font-semibold text-[15px] tracking-wide text-[#0a0a0a]" style={{ background: s.accent }} >{s.cta} <FaArrowRight className="inline-block ml-2" /></button>
            </div>
        <div className="flex-1 hidden md:flex justify-end">
          <img src={s.img} alt={s.title} className="w-[380px] h-[380px] object-cover rounded-xl opacity-90 shadow-2xl transition-all duration-700"/>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-2.5">
        {slides.map((_, i) => (
          <button  key={i} onClick={() => goTo(i)} style={{width: i === current ? 28 : 8,height: 8,borderRadius: 4,background: i === current ? s.accent : "rgba(255,255,255,0.3)",border: "none",cursor: "pointer",padding: 0,transition: "all 0.3s ease", }}/>
        ))}
      </div>
      <button onClick={() => goTo((current - 1 + slides.length) % slides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all text-xl">
        <FaArrowLeft />
      </button>
      <button onClick={() => goTo((current + 1) % slides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all text-xl" >
        <FaArrowRight />
      </button>
    </section>
  );
}
