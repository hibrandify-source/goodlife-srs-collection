"use client";

import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t" style={{ backgroundColor: "#141414", borderColor: "#2A2A2A" }}>
      <div className="container-custom py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span
                className="text-[10px] tracking-[0.25em] uppercase block"
                style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                T H E
              </span>
              <span
                className="text-2xl text-white tracking-[0.1em]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                GOOD LIFE
              </span>
              <p
                className="text-[8px] tracking-[0.4em] uppercase mt-[-1px]"
                style={{ color: "#C8A97E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                R E S T A U R A N T
              </p>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Contemporary cuisine and world-class hospitality at
              Pier Harbour, Victoria Island, Lagos. Part of SRS Collection.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/thegoodliferestaurantbysrs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border rounded-full flex items-center justify-center transition-all duration-300"
                style={{ borderColor: "#2A2A2A", color: "rgba(255,255,255,0.4)" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8A97E"; e.currentTarget.style.color = "#C8A97E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 border rounded-full flex items-center justify-center transition-all duration-300"
                style={{ borderColor: "#2A2A2A", color: "rgba(255,255,255,0.4)" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8A97E"; e.currentTarget.style.color = "#C8A97E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase text-white font-medium mb-6"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Quick Links
            </h4>
            <div className="space-y-3">
              {[
                { href: "/menu", label: "Our Menu" },
                { href: "/reservations", label: "Reservations" },
                { href: "/#private-dining", label: "Private Dining" },
                { href: "/#gallery", label: "Gallery" },
                { href: "/srs", label: "SRS Collection" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm transition-colors duration-300"
                  style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C8A97E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase text-white font-medium mb-6"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#C8A97E" }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  14A, AJ Marinho Drive,
                  <br />
                  Victoria Island, Lagos
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#C8A97E" }} />
                <div>
                  <a href="tel:+2349116307214" className="text-sm block hover:text-[#C8A97E] transition-colors" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    +234 911 630 7214
                  </a>
                  <a href="tel:+2348124026101" className="text-sm block hover:text-[#C8A97E] transition-colors" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    +234 812 402 6101
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Instagram size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#C8A97E" }} />
                <a
                  href="https://instagram.com/thegoodliferestaurantbysrs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-[#C8A97E] transition-colors"
                  style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                >
                  @thegoodliferestaurantbysrs
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase text-white font-medium mb-6"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Opening Hours
            </h4>
            <div className="space-y-3">
              {[
                { day: "Monday — Thursday", time: "12pm — 11pm" },
                { day: "Friday — Saturday", time: "12pm — 1am" },
                { day: "Sunday", time: "12pm — 10pm" },
              ].map((item) => (
                <div key={item.day} className="flex justify-between text-sm" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  <span style={{ color: "rgba(255,255,255,0.4)" }}>{item.day}</span>
                  <span style={{ color: "rgba(255,255,255,0.6)" }}>{item.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 border" style={{ borderColor: "#C8A97E20", backgroundColor: "#C8A97E08" }}>
              <p className="text-xs uppercase tracking-[0.15em] mb-1" style={{ color: "#C8A97E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Prices Include
              </p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                VAT 7.5% · Lagos Consumption Tax 5% · Service Charge 10%
              </p>
            </div>
          </div>
        </div>

        <div className="gold-line mt-12 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
            © {new Date().getFullYear()} The Good Life Restaurant. All rights reserved.
          </p>
          <p className="text-xs" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
            <Link href="/srs" className="transition-colors" style={{ color: "rgba(200,169,126,0.6)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C8A97E")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,169,126,0.6)")}
            >
              Part of SRS Collection
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}