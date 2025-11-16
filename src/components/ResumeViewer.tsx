"use client";

interface ResumeViewerProps {
  title?: string;
}

export default function ResumeViewer({
  title = "📄 My Resume",
}: ResumeViewerProps) {
  return (
    <div className="w-full bg-slate-950 text-white py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">{title}</h2>

        {/* Resume PDF Viewer */}
        <div className="border border-slate-800 rounded-xl overflow-hidden shadow-xl shadow-slate-900/40">
          <iframe
            src="/resume.pdf"
            className="w-full h-[75vh]"
            title="Resume PDF Viewer"
          ></iframe>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-red-600 px-6 py-3 text-lg font-medium text-white hover:bg-red-500 transition-all"
          >
            Open in New Tab
          </a>

          <a
            href="/resume.pdf"
            download="Pushpendra-Singh-Chouhan-Resume.pdf"
            className="rounded-full border border-red-500 px-6 py-3 text-lg font-medium text-red-400 hover:bg-red-600 hover:text-white transition-all"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
