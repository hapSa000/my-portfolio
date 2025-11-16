"use client";

import { useEffect, useState } from "react";

export default function Welcome({ onFinish }: { onFinish: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      onFinish();
    }, 2600); // show for 2.6 sec
    return () => clearTimeout(timer);
  }, [onFinish]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black text-white z-[9999] animate-fade">
      <h1 className="text-3xl font-bold animate-pop">
        🤗 So happy to see you! Your presence means more than you think.
      </h1>

      <style>{`
        @keyframes pop {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fade {
          0% { opacity: 1; }
          85% { opacity: 1; }
          100% { opacity: 0; }
        }
        .animate-pop { animation: pop 1.2s ease-out forwards; }
        .animate-fade { animation: fade 2.6s ease-out forwards; }
      `}</style>
    </div>
  );
}
