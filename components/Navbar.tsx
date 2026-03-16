"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#private-dining", label: "Private Dining" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#2A2A2A]"
            : "bg-transparent"
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(10, 10, 10, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
<Link href="/" className="relative z-10">
  <div className="flex flex-col items-start">
    <div className="flex items-center gap-1">
      <span
        className="text-[10px] tracking-[0.25em] uppercase"
        style={{
          color: "rgba(255,255,255,0.5)",
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
      >
        T H E
      </span>
    </div>
    <span
      className="text-xl md:text-2xl text-white tracking-[0.15em]"
      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
    >
      GOOD LIFE
    </span>
    <span
      className="text-[8px] tracking-[0.4em] uppercase mt-[-1px]"
      style={{
        color: "#C8A97E",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      R E S T A U R A N T
    </span>
  </div>
</Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[13px] tracking-[0.2em] uppercase transition-colors duration-300"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#C8A97E")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.8)")
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <Link
                href="/reservations"
                className="hidden md:inline-flex btn-primary text-xs py-3 px-6"
              >
                Reserve a Table
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-white p-2"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center"
          style={{
            backgroundColor: "rgba(10, 10, 10, 0.98)",
            backdropFilter: "blur(16px)",
          }}
        >
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-3xl text-white hover:text-[#C8A97E] transition-colors"
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservations"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-4"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}