"use client";

import { useState } from "react";

export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="https://wa.me/9779845385332"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip */}
      <span
        className={`absolute bottom-full right-0 mb-2 whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg pointer-events-none transition-all duration-200 ${
          hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        Chat with us on WhatsApp
      </span>

      {/* Button */}
      <div
        className={`w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 hover:shadow-xl ${
          hovered ? "scale-110" : "scale-100"
        }`}
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8 fill-white">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.914 15.914 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.6c-.39 1.1-1.932 2.014-3.164 2.282-.844.18-1.946.324-5.656-1.216-4.748-1.968-7.804-6.78-8.038-7.094-.226-.314-1.886-2.512-1.886-4.792s1.194-3.4 1.618-3.866c.424-.466.924-.582 1.232-.582.308 0 .616.002.886.016.284.014.666-.108 1.042.794.39.936 1.322 3.216 1.438 3.45.116.234.194.508.038.82-.156.314-.234.508-.466.782-.232.274-.488.612-.696.822-.232.234-.474.488-.204.958.27.468 1.2 1.98 2.576 3.208 1.77 1.578 3.262 2.068 3.73 2.302.466.234.74.194 1.012-.116.274-.312 1.168-1.36 1.478-1.826.31-.468.62-.388 1.044-.234.426.156 2.704 1.276 3.168 1.508.466.232.776.35.892.54.116.192.116 1.104-.274 2.204z" />
        </svg>
      </div>

      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366]/40 animate-ping pointer-events-none" style={{ animationDuration: "2s" }} />
      <span className="absolute -inset-1.5 rounded-full border-2 border-[#25D366]/20 animate-ping pointer-events-none" style={{ animationDuration: "2s", animationDelay: "0.5s" }} />
    </a>
  );
}
