"use client";
import { ReactTyped } from "react-typed";
import SocialCTA from "./SocialCTA";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      {/* 👋 Main Heading */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
        Hello, I'm <br />
        <span className="text-red-500">Pushpendra Singh Chouhan</span>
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
      <p className="mt-4 text-slate-300 max-w-3xl">
        Full-Stack JavaScript Developer specializing in React.js & React Native,
        with a proven track record of delivering high-performance web and mobile
        apps, including a production app with{" "}
        <span className="font-bold text-slate-100">
          100K+ downloads with 4★+ ratings
        </span>
        . Experienced in GraphQL, TypeScript, Firebase, Socket.io, Stripe,
        Razorpay, MSAL, and Azure, with a strong focus on scalability, real-time
        features, and seamless user experiences.
      </p>
      <SocialCTA />
    </section>
  );
}
