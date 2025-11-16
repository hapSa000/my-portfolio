"use client";

import { useEffect, useState } from "react";
import Welcome from "@/components/Welcome";

import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const visited = localStorage.getItem("visited");
    if (!visited) {
      setShowSplash(true);
      localStorage.setItem("visited", "true");
    }
  }, []);

  return (
    <>
      {showSplash && <Welcome onFinish={() => setShowSplash(false)} />}

      {!showSplash && (
        <main className="mt-16">
          <Navbar />
          <div className="mx-auto max-w-6xl px-2 py-8 space-y-24">
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Clients />
            <Testimonials />
            <Contact />
          </div>
          <Footer />
        </main>
      )}
    </>
  );
}
