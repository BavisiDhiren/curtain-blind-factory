"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/curtains", label: "Curtains" },
  { href: "/blinds", label: "Blinds" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar */}
      <div className="bg-[#0F3A4D] text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <span>Serving all of Malaysia &amp; Singapore</span>
          <div className="hidden md:flex gap-6">
            <a href="tel:+60123456789" className="hover:text-[#C8A951] transition-colors">
              +60 12-345 6789
            </a>
            <a href="mailto:info@curtainandblindfactory.com" className="hover:text-[#C8A951] transition-colors">
              info@curtainandblindfactory.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-bold text-[#1B5E7B] tracking-tight">
            Curtain &amp; Blinds Factory
          </span>
          <span className="text-xs text-gray-500 tracking-wider">by Artwork Fabrics</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-[#1B5E7B] font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/quote"
            className="bg-[#1B5E7B] text-white px-6 py-2.5 rounded-lg hover:bg-[#0F3A4D] transition-colors font-medium"
          >
            Get Free Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-gray-700 hover:text-[#1B5E7B] font-medium border-b border-gray-100"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/quote"
            className="block mt-3 text-center bg-[#1B5E7B] text-white px-6 py-3 rounded-lg font-medium"
            onClick={() => setMobileOpen(false)}
          >
            Get Free Quote
          </Link>
        </div>
      )}
    </header>
  );
}
