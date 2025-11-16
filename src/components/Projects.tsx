"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);

  const projects = [
    {
      title: "UHG — Optum Claims & Payer Portal",
      short:
        "Claims workflows, benefits & eligibility portal for healthcare operations.",
      tech: ["React.js", "Redux", "MSAL", "REST APIs", "Azure"],
      details: [
        "Worked on enterprise-scale payer & claims management portal.",
        "Implemented secure authentication & role-based access with MSAL + Azure AD.",
        "Developed UI components for member eligibility, benefits, claim reviews & submissions.",
        "Optimized rendering for data-heavy screens, improving performance and user workflow speed.",
      ],
    },
    {
      title:
        "Dr. B. Lal Clinical Laboratory — Diagnostic App (100K+ Downloads ⭐4+)",
      short:
        "Book lab tests, view medical reports, track samples in real-time.",
      tech: ["React Native", "Firebase", "Razorpay", "Push Notifications"],
      details: [
        "Achieved 100,000+ downloads with a 4+ star Play Store rating.",
        "Enabled lab test booking, report downloads & sample tracking.",
        "Integrated payments with Razorpay + Paytm & implemented offline-ready screens.",
        "Optimized rendering and navigation, reducing app load time and enhancing UX.",
      ],
    },
    {
      title: "PharmaGo — Online Pharmacy & Prescription Ordering",
      short:
        "Order medicines via digital prescription uploads with secure in-app payments.",
      tech: ["React Native", "Firebase", "PayGate", "Paytm", "Geolocation"],
      details: [
        "Connected users to local pharmacies for fast medical deliveries.",
        "Implemented digital prescription upload & secure online payments.",
        "Integrated geolocation-based store mapping and delivery ETA tracking.",
      ],
    },
    {
      title: "Tolivi — Video Content & Real-Time Communication Platform",
      short: "Media sharing, real-time chat, and secure video communication.",
      tech: ["React Native", "Socket.io", "Firebase Storage"],
      details: [
        "Led frontend development, architecting chat & content delivery modules.",
        "Implemented secure access, multimedia messaging, and background uploads.",
        "Improved performance of video streams and reduced loading delays.",
      ],
    },
    {
      title: "KitchenConnect — IoT Kitchen Monitoring & Automation",
      short:
        "Real-time IoT dashboards for remote restaurant kitchen operations.",
      tech: ["React.js", "WebSockets", "IoT APIs"],
      details: [
        "Built dashboards to monitor hygiene, temperature, and equipment statuses.",
        "Enabled automation triggers and real-time alerts for fault conditions.",
        "Used remote telemetry to reduce downtime and improve operational safety.",
      ],
    },
    {
      title: "Applied Materials — A10 Semiconductor Engineering Tool",
      short:
        "UI modules for wafer fabrication process analysis & equipment reliability.",
      tech: ["React.js", "Data Visualization", "Workflow Components"],
      details: [
        "Contributed to critical UI modules for semiconductor fabrication engineering.",
        "Developed workflow components for wafer/equipment analysis and reliability reporting.",
        "Improved data rendering and visualization for large engineering datasets.",
      ],
    },
    {
      title: "Husqvarna — Forestry & Garden Tools Testing",
      short:
        "Diagnostic dashboards for chainsaws, robotic mowers, and garden equipment.",
      tech: ["React.js", "Data Visualization"],
      details: [
        "Built testing & performance dashboards for forestry and gardening tools.",
        "Ensured validation of safety, battery performance, and field testing.",
      ],
    },
    {
      title: "Alcomo Hygiene Compliance App",
      short:
        "Food safety compliance checks with evidence uploads & PDF audits.",
      tech: ["React Native", "PDF Reporting", "Offline Sync"],
      details: [
        "Improved compliance documentation efficiency by 40% across multi-location kitchens.",
        "Enabled audit logs, temperature checks, and evidence submissions.",
        "Generated PDF inspection summaries and cloud-based audit reports.",
      ],
    },
    {
      title: "Kahawa Café — Mobile Ordering & Real-Time Order Tracking",
      short: "Order bakery & breakfast items with live order tracking.",
      tech: ["React Native", "Firebase", "Push Notifications"],
      details: [
        "Developed complete ordering flow and real-time order updates.",
        "Integrated push notifications for pickup and delivery readiness.",
      ],
    },
  ];

  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="text-3xl font-bold mb-10">🚀 Projects</h2>

      <div className="grid gap-6 md:grid-cols-2 grid-cols-1">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="border border-slate-800 bg-slate-900/60 p-5 rounded-2xl shadow-lg shadow-slate-900/40"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-white">
              {project.title}
            </h3>
            <p className="text-slate-300 mt-2 text-sm">{project.short}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-full bg-slate-800 border border-slate-700 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* View More Button */}
            <button
              onClick={() => setActive(active === index ? null : index)}
              className="text-red-400 mt-3 text-sm hover:underline flex items-center gap-1"
            >
              {active === index ? "Hide Details" : "View Details"}{" "}
              <FaExternalLinkAlt size={12} />
            </button>

            {/* Expanded Case Study */}
            <AnimatePresence>
              {active === index && (
                <motion.ul
                  className="mt-3 space-y-1 text-slate-300 text-sm list-disc pl-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {project.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
