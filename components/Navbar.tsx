"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-cream-50/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span
            className="text-2xl text-sage-700"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600, letterSpacing: "0.05em" }}
          >
            Zen Pilates
          </span>
          <span className="text-xs text-sage-400 tracking-[0.25em] uppercase font-body font-light">
            Studio
          </span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide text-sage-700">
          {[
            { href: "#clases", label: "Clases" },
            { href: "#metodo", label: "Método" },
            { href: "#horarios", label: "Horarios" },
            { href: "#contacto", label: "Contacto" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative group hover:text-sage-500 transition-colors"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-sage-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/auth"
              className="text-sage-500 text-sm hover:text-sage-700 transition-colors"
            >
              Mi cuenta
            </Link>
          </li>
          <li>
            <Link
              href="/horarios"
              className="ml-2 bg-sage-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-sage-700 transition-colors"
            >
              Reservar clase
            </Link>
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-5 h-0.5 bg-sage-700 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-sage-700 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-sage-700 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream-50 border-t border-sage-100 px-6 py-4 flex flex-col gap-4 font-body text-sage-700">
          {["#clases", "#metodo", "#horarios", "#contacto"].map((href) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} className="capitalize">
              {href.replace("#", "")}
            </a>
          ))}
          <Link href="/horarios" className="bg-sage-600 text-white px-5 py-2 rounded-full text-center text-sm font-medium">
            Reservar clase
          </Link>
        </div>
      )}
    </nav>
  );
}
