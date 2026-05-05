"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons/SocialIcons";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-sole-pink flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="font-playfair font-bold text-white text-lg leading-none">S</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={`font-playfair font-bold text-lg transition-colors ${
                  scrolled ? "text-sole-dark" : "text-white"
                }`}
              >
                Solé
              </span>
              <span
                className={`text-xs tracking-widest uppercase transition-colors ${
                  scrolled ? "text-sole-pink" : "text-sole-pink-muted"
                }`}
              >
                Renta de Vestidos
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-sole-pink ${
                  scrolled ? "text-sole-dark" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://instagram.com/solerentadevestidos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`transition-colors hover:text-sole-pink ${
                scrolled ? "text-sole-dark" : "text-white"
              }`}
            >
              <InstagramIcon width={20} height={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`transition-colors hover:text-sole-pink ${
                scrolled ? "text-sole-dark" : "text-white"
              }`}
            >
              <FacebookIcon width={20} height={20} />
            </a>
            <a
              href="https://wa.me/5218001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 bg-sole-pink hover:bg-sole-pink-dark text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors shadow-sm"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-sole-dark hover:bg-gray-100" : "text-white hover:bg-white/10"
            }`}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sole-dark font-medium hover:text-sole-pink transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
              <a
                href="https://instagram.com/solerentadevestidos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sole-dark hover:text-sole-pink transition-colors"
              >
                <InstagramIcon width={22} height={22} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sole-dark hover:text-sole-pink transition-colors"
              >
                <FacebookIcon width={22} height={22} />
              </a>
              <a
                href="https://wa.me/5218001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sole-pink hover:bg-sole-pink-dark text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
