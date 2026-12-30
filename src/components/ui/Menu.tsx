"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#sobre" },
  { label: "Destaque", href: "#destaque" },
  { label: "Agenda", href: "#agenda" },
  { label: "Discografia", href: "#discografia" },
  { label: "Galeria", href: "#galeria" },
];

// Icon colour over each section. Sections not listed here have a light background: brown icon.
const iconColors: Record<string, string> = {
  hero: "text-beige lg:text-dark-brown",
  discografia: "text-beige",
  // Some photos are bright, so the icon gets a soft shadow
  galeria: "text-beige drop-shadow-[0_0_4px_rgb(51_45_44/0.8)]",
};

// Distance from the top of the screen to the middle of the icon
const ICON_CENTER = 46;

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const [sectionBehind, setSectionBehind] = useState("hero");

  // The icon is fixed, so its colour follows the section that is behind it
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const behind = [...document.querySelectorAll("section[id], footer[id]")].find((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top <= ICON_CENTER && bottom > ICON_CENTER;
      });
      if (behind) setSectionBehind(behind.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      {/* Toggle button — always fixed top-right */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        className={`fixed top-6 right-6 z-50 cursor-pointer transition-colors hover:opacity-70 ${
          isOpen ? "text-dark-brown" : (iconColors[sectionBehind] ?? "text-dark-brown")
        }`}
      >
        {isOpen ? (
          <svg
            className="block w-7 h-7 md:w-11 md:h-11"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg
            className="block w-7 h-7 md:w-11 md:h-11"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="21" y2="17" />
          </svg>
        )}
      </button>

      {/* Full-screen overlay — beige with slight transparency */}
      <div
        inert={!isOpen}
        className={`fixed inset-0 z-40 bg-beige/90 backdrop-blur-sm flex flex-col items-center justify-center transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-6 md:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-heading text-dark-brown uppercase tracking-[0.3em] text-base md:text-lg cursor-pointer hover:text-pink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
