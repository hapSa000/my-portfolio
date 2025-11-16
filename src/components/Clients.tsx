"use client";

const clients = [
  {
    name: "PharmaGo",
    role: "Healthcare & Pharma Solutions",
    color: "#1E40AF", // Blue
  },
  {
    name: "Dr. B. Lal",
    role: "Diagnostics & Lab Services",
    color: "#7E22CE", // Purple
  },
  {
    name: "ALCOMO",
    role: "Beverage Supply Chain",
    color: "#B45309", // Brown/Orange
  },
  {
    name: "Applied Materials",
    role: "Semiconductor Manufacturing",
    color: "#0369A1", // Deep Sky Blue
  },
  {
    name: "Maybank",
    role: "FinTech Banking Experience",
    color: "#CA8A04", // Gold
  },
  {
    name: "Kitchen Connect",
    role: "Food & Cloud Kitchens",
    color: "#DC2626", // Red
  },
  {
    name: "Husqvarna",
    role: "IoT & Garden Robotics",
    color: "#1D4ED8", // Royal Blue
  },
  {
    name: "Tolivi",
    role: "E-commerce Solutions",
    color: "#15803D", // Green
  },
];

export default function Clients() {
  const looped = [...clients, ...clients];

  return (
    <section id="clients" className="scroll-mt-24 py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">
        ⭐ Trusted By Global Clients
      </h2>

      <div className="overflow-hidden">
        <div className="flex gap-6 animate-bounceScroll whitespace-nowrap">
          {looped.map((c, i) => (
            <div
              key={i}
              className="w-[180px] h-[180px] flex flex-col items-center justify-center rounded-full shadow-2xl text-center p-4 shrink-0"
              style={{
                backgroundColor: c.color ?? "#334155", // fallback color
              }}
            >
              <p className="text-white text-[16px] font-bold leading-tight">
                {c.name}
              </p>
              <p className="text-white/90 text-[12px] leading-tight mt-2 px-2">
                {c.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes bounceScroll {
          0% { transform: translateX(0); }
          50% { transform: translateX(-46%); }
          100% { transform: translateX(0); }
        }
        .animate-bounceScroll {
          animation: bounceScroll 18s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
