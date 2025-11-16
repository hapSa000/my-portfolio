export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} Pushpendra Singh Chouhan. All rights
          reserved.
        </p>
        <p>Built with Next.js & Tailwind CSS.</p>
      </div>
    </footer>
  );
}
