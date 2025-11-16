"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { ReactTyped } from "react-typed";

export default function Hero() {
  return (
    <section id="hero" className="pt-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1"
      >
        {/* 👋 Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
          <span className="text-red-500">Hello I am </span>
        </h1>

        {/* ✍️ Typing Animation */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-200">
          <ReactTyped
            strings={[
              "Frontend Developer",
              "React JS Developer",
              "React Native Developer",
              "Full-Stack Developer",
              "UI/UX Enthusiast",
            ]}
            typeSpeed={60}
            backSpeed={40}
            backDelay={1200}
            loop
          />
        </h2>

        <p className="mt-4 text-slate-300 max-w-xl">
          Senior Frontend Developer building{" "}
          <span className="font-semibold text-slate-100">
            fast, scalable and delightful
          </span>{" "}
          web & mobile apps using React, React Native and Next.js.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="text-sm text-slate-300 hover:text-white"
          >
            Contact Me
          </a>
        </div>
        <div className="mt-6 flex gap-4">
          <a
            href="https://github.com/your-github"
            target="_blank"
            className="flex items-center gap-2 text-sm text-slate-300 hover:text-white"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/your-linkedin"
            target="_blank"
            className="flex items-center gap-2 text-sm text-slate-300 hover:text-white"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex-1 flex items-center justify-center"
      >
        <div className="relative h-56 w-56 md:h-64 md:w-64">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/30 via-accent/40 to-purple-500/40 blur-2xl" />
          <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur shadow-xl">
            <div className="flex flex-col items-center gap-2 px-6 text-sm">
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300 text-xs">
                Open to Opportunities
              </span>
              <p className="text-slate-200 text-center">
                Building production-ready{" "}
                <span className="font-semibold">React & React Native</span>{" "}
                applications with clean architecture & pixel-perfect UI.
              </p>
              <p className="text-[11px] text-slate-400">
                5+ years · HCL Technologies · Global clients
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
