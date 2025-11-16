"use client";

import { motion } from "framer-motion";
import { FaBuilding } from "react-icons/fa";

export default function Experience() {
  const experience = [
    {
      role: "Technical Lead",
      company: "HCL Technologies, Noida",
      duration: "Jun 2022 – Present",
      points: [
        "Leading front-end engineering using React.js & React Native for enterprise-scale applications.",
        "Architecting scalable UI systems and performance-optimized application flows.",
        "Implementing real-time features, secure authentication (MSAL/Firebase), and payment integrations.",
        "Mentoring developers and enforcing code quality and best practices.",
      ],
    },
    {
      role: "Senior React Native Developer",
      company: "Octal Info Solution",
      duration: "Apr 2021 – Jun 2022",
      points: [
        "Developed high-performance mobile apps using React Native for Android & iOS.",
        "Integrated push notifications, deep linking, and secure in-app payments (Stripe/Razorpay/Paytm).",
        "Improved app performance resulting in a smoother UI/UX and reduced load time.",
      ],
    },
    {
      role: "Software Developer",
      company: "Devtechnosys",
      duration: "Jan 2020 – Apr 2021",
      points: [
        "Built rich web interfaces using React.js, REST APIs, and modern JavaScript.",
        "Developed real-time chat and dashboards with Socket.io & Firebase.",
        "Collaborated in Agile environment with UI/UX and backend teams for timely delivery.",
      ],
    },
    {
      role: "Web Designer",
      company: "Forthpro Info Solutions",
      duration: "Jan 2018 – Dec 2019",
      points: [
        "Designed responsive web pages using HTML, CSS, JavaScript, and Bootstrap.",
        "Converted design mockups into pixel-perfect, mobile-first user interfaces.",
      ],
    },
  ];

  return (
    <section id="experience" className="scroll-mt-24">
      <h2 className="text-3xl font-bold mb-10">💼 Experience</h2>

      <div className="relative border-l border-slate-700 pl-6 space-y-12">
        {experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[11px] mt-1 w-5 h-5 rounded-full bg-red-500 border-2 border-black"></span>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-slate-900/40">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <FaBuilding className="text-red-400" /> {exp.role}
              </h3>
              <p className="text-red-400 font-medium">{exp.company}</p>
              <p className="text-slate-400 text-sm mb-3">{exp.duration}</p>

              <ul className="text-slate-300 space-y-1 list-disc pl-5 text-sm">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
