import { Mail, Linkedin, Github, Instagram } from "lucide-react";
import { FaStackOverflow } from "react-icons/fa";

export default function SocialCTA() {
  return (
    <div className="flex flex-col gap-6 mt-10">
      {/* CTA Buttons */}
      <div className="flex gap-4">
        <a
          href="#contact"
          className="rounded-full border border-red-500 px-8 py-3 text-lg font-medium text-white hover:bg-red-600 transition-all"
        >
          Hire Me
        </a>

        <a
          href="/resume" // update with your file path
          target="_blank"
          className="rounded-full bg-red-600 px-8 py-3 text-lg font-medium text-white hover:bg-red-500 transition-all"
        >
          View Resume
        </a>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-5 text-white text-3xl">
        <a
          href="mailto:pushpendra.chouhan998@mail.com"
          className="hover:scale-110 transition"
        >
          <Mail size={34} />
        </a>
        <a
          href="https://www.linkedin.com/in/pushpendra-singh-chouhan-284b70177/"
          target="_blank"
          className="hover:scale-110 transition"
        >
          <Linkedin size={34} />
        </a>
        <a
          href="https://github.com/hapSa000"
          target="_blank"
          className="hover:scale-110 transition"
        >
          <Github size={34} />
        </a>
        <a
          href="https://instagram.com/your-profile"
          target="_blank"
          className="hover:scale-110 transition"
        >
          <Instagram size={34} />
        </a>
        <a
          href="https://stackoverflow.com/users/9856580/pushpendra-chouhan"
          target="_blank"
          className="hover:scale-110 transition"
        >
          <FaStackOverflow size={34} />
        </a>
      </div>
    </div>
  );
}
