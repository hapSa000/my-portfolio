// app/page.tsx

import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
// import Hero from "@/components/hero";

import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="mt-16">
      <Navbar />
      <div className="mx-auto max-w-6xl px-2 py-8 space-y-24">
        {/* <Hero /> */}
        <About />
        <Skills />
        <Experience />
        <Projects />

        <Testimonials />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
