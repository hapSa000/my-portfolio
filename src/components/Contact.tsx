import { Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-2 text-slate-300 max-w-xl">
        Looking for a{" "}
        <span className="font-semibold text-slate-100">
          Frontend Developer (React / React Native)
        </span>{" "}
        for your team or project? I&apos;d love to connect.
      </p>
      <div className="mt-5 flex flex-wrap gap-4">
        <a
          href="mailto:pushpendrachouhan998@gmail.com"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30"
        >
          <Mail className="h-4 w-4" />
          Email Me
        </a>
        <a
          href="https://wa.me/917414059605"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2.5 text-sm text-slate-200 hover:border-primary hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </section>
  );
}
