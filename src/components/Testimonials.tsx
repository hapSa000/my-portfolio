"use client";

import { useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Raees Carem — Founder, PharmaGo",
    text: "Working with Pushpendra Singh was a turning point for PharmaGo. He built a seamless medicine ordering experience with secure payments and real-time tracking. Highly recommended!",
  },
  {
    name: "Management — Dr. B. Lal Clinical Laboratory",
    text: "A highly impactful diagnostic app that surpassed 100K+ downloads. Patients can book tests and access reports easily, thanks to his excellent product engineering.",
  },
  {
    name: "Optum / UnitedHealth Group (UHG)",
    text: "Delivered secure and scalable UI for enterprise claims workflows with Azure AD / MSAL. Strong front-end architecture and reliable execution.",
  },
  {
    name: "KitchenConnect Product Owner",
    text: "Provided a reliable IoT-driven remote kitchen monitoring system that improved automation and compliance efficiency across branches.",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // only scroll if we actually overflow horizontally
    if (el.scrollWidth <= el.clientWidth) return;

    const speed = 1; // px per tick
    const intervalMs = 35;

    const id = window.setInterval(() => {
      el.scrollLeft += speed;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
        el.scrollLeft = 0;
      }
    }, intervalMs);

    return () => window.clearInterval(id);
  }, []);

  const looped = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="scroll-mt-24">
      <h2 className="text-3xl font-bold mb-6">⭐ Testimonials</h2>

      <div ref={containerRef} className="overflow-hidden pr-2">
        <div className="flex gap-4">
          {looped.map((t, i) => (
            <div
              key={i}
              className="min-w-[320px] max-w-[320px] border border-slate-800 bg-slate-900/60 p-5 rounded-2xl shadow-lg shadow-slate-900/40 whitespace-normal"
            >
              <p className="text-slate-200 text-sm leading-relaxed">
                "{t.text}"
              </p>
              <p className="text-red-400 text-xs font-semibold mt-3">
                — {t.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
