"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Instagram, Facebook, Twitter, Mail } from "lucide-react";

const brands = [
  {
    name: "Goodlife",
    tagline: "Restaurant & Lounge",
    description:
      "Contemporary African cuisine meets world-class hospitality. Fine dining, craft cocktails, and private events in the heart of Lagos.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    href: "/",
    color: "#C8A97E",
    features: ["Fine Dining", "Craft Cocktails", "Private Events"],
  },
  {
    name: "SRS Apartments",
    tagline: "Luxury Living",
    description:
      "Premium serviced apartments designed for comfort and sophistication. Short and long-term stays with world-class amenities in Lagos's finest locations.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    href: "/apartments",
    color: "#7EA8C8",
    features: ["Serviced Apartments", "Premium Amenities", "Prime Locations"],
  },
  {
    name: "SRS Wellness",
    tagline: "Mind, Body & Soul",
    description:
      "A holistic wellness experience offering spa treatments, fitness programs, and rejuvenation services. Your sanctuary for total well-being.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    href: "/wellness",
    color: "#97C87E",
    features: ["Spa & Treatments", "Fitness", "Holistic Wellness"],
  },
];

export default function SRSHub() {
  const [hoveredBrand, setHoveredBrand] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#0A0A0A]" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-28 left-8 md:left-16 w-20 h-20 border-t border-l border-white/10" />
        <div className="absolute top-28 right-8 md:right-16 w-20 h-20 border-t border-r border-white/10" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span
              className="text-xs tracking-[0.4em] uppercase"
              style={{
                color: "#C8A97E",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
              }}
            >
              Welcome to
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-2 leading-[0.9]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            SRS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl text-white/90 mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Collection
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="w-32 h-[1px] mx-auto mb-8"
            style={{ backgroundColor: "#C8A97E" }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontFamily: "var(--font-inter), system-ui, sans-serif",
            }}
          >
            A curated portfolio of luxury lifestyle brands — dining,
            living, and wellness — all under one roof in Lagos, Nigeria.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-wrap items-center justify-center gap-8"
          >
            {brands.map((brand) => (
              <a
                key={brand.name}
                href={brand.href}
                className="text-sm tracking-[0.2em] uppercase transition-colors duration-300"
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = brand.color)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(255,255,255,0.5)")
                }
              >
                {brand.name}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Brand Cards Section */}
      <section className="py-24 md:py-32">
        <div className="container-custom">
          <div className="text-center mb-20">
            <p className="section-label mb-4">Our Brands</p>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl text-white leading-tight"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Three Pillars of the{" "}
              <span className="italic" style={{ color: "#C8A97E" }}>
                Good Life
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                onMouseEnter={() => setHoveredBrand(i)}
                onMouseLeave={() => setHoveredBrand(null)}
              >
                <Link href={brand.href} className="block group">
                  <div
                    className="relative overflow-hidden border transition-all duration-500"
                    style={{
                      backgroundColor: "#141414",
                      borderColor:
                        hoveredBrand === i
                          ? `${brand.color}40`
                          : "#2A2A2A",
                    }}
                  >
                    {/* Image */}
                    <div className="relative h-72 md:h-80 overflow-hidden">
                      <Image
                        src={brand.image}
                        alt={brand.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />

                      {/* Colored accent line on hover */}
                      <div
                        className="absolute bottom-0 left-0 right-0 h-[2px] transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100"
                        style={{ backgroundColor: brand.color }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <div className="flex items-center gap-3 mb-2">
                        <h3
                          className="text-2xl text-white"
                          style={{
                            fontFamily:
                              "var(--font-playfair), Georgia, serif",
                          }}
                        >
                          {brand.name}
                        </h3>
                        <span
                          className="text-[10px] tracking-[0.2em] uppercase px-2 py-1"
                          style={{
                            color: brand.color,
                            backgroundColor: `${brand.color}15`,
                            fontFamily:
                              "var(--font-inter), system-ui, sans-serif",
                          }}
                        >
                          {brand.tagline}
                        </span>
                      </div>

                      <p
                        className="text-sm leading-relaxed mb-6"
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontFamily:
                            "var(--font-inter), system-ui, sans-serif",
                        }}
                      >
                        {brand.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {brand.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 border"
                            style={{
                              color: "rgba(255,255,255,0.5)",
                              borderColor: "#2A2A2A",
                              fontFamily:
                                "var(--font-inter), system-ui, sans-serif",
                            }}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div
                        className="flex items-center gap-2 text-sm tracking-[0.15em] uppercase transition-colors duration-300"
                        style={{
                          color: brand.color,
                          fontFamily:
                            "var(--font-inter), system-ui, sans-serif",
                        }}
                      >
                        <span>Explore</span>
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-2"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/90" />
        </div>

        <div className="relative z-10 container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="section-label mb-6">Our Philosophy</p>
              <h2
                className="text-3xl md:text-5xl text-white mb-8 leading-tight"
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                }}
              >
                Curating Lagos&apos;s Finest{" "}
                <span className="italic" style={{ color: "#C8A97E" }}>
                  Lifestyle Experiences
                </span>
              </h2>
              <p
                className="text-base md:text-lg leading-relaxed mb-6"
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                SRS Collection was born from a simple belief: that life in
                Lagos deserves to be experienced at its finest. From the
                food on your plate to the spaces where you rest and
                rejuvenate, every detail should feel intentional, elevated,
                and unforgettable.
              </p>
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                Each brand in our collection stands on its own as a
                best-in-class experience, yet together they form something
                greater — a complete lifestyle ecosystem where dining,
                living, and wellness seamlessly connect.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-3 gap-8 mt-16"
            >
              {[
                { value: "3", label: "Luxury Brands" },
                { value: "8+", label: "Years of Excellence" },
                { value: "1", label: "Unified Vision" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="text-4xl md:text-5xl mb-2"
                    style={{
                      color: "#C8A97E",
                      fontFamily:
                        "var(--font-playfair), Georgia, serif",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-[10px] tracking-[0.2em] uppercase"
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontFamily:
                        "var(--font-inter), system-ui, sans-serif",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cross-Promotion */}
      <section className="py-24 md:py-32" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-6">The Full Experience</p>
            <h2
              className="text-3xl md:text-5xl text-white mb-6"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Dine. Stay.{" "}
              <span className="italic" style={{ color: "#C8A97E" }}>
                Rejuvenate.
              </span>
            </h2>
            <p
              className="text-base max-w-lg mx-auto mb-12 leading-relaxed"
              style={{
                color: "rgba(255,255,255,0.5)",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
              }}
            >
              Experience the SRS Collection as it was meant to be — a
              seamless journey across all three brands. Exclusive packages
              available.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:hello@srscollection.com" className="btn-primary">
                Contact Us
              </a>
              <a href="tel:+2341234567890" className="btn-outline">
                Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t" style={{ backgroundColor: "#141414", borderColor: "#2A2A2A" }}>
        <div className="container-custom py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <h3
                className="text-2xl text-white mb-2"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                SRS Collection
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                Curating Lagos&apos;s finest lifestyle experiences across dining,
                living, and wellness.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 border rounded-full flex items-center justify-center transition-all duration-300"
                    style={{ borderColor: "#2A2A2A", color: "rgba(255,255,255,0.4)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#C8A97E";
                      e.currentTarget.style.color = "#C8A97E";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#2A2A2A";
                      e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h4
                className="text-xs tracking-[0.2em] uppercase text-white font-medium mb-6"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                Our Brands
              </h4>
              <div className="space-y-3">
                {brands.map((brand) => (
                  <Link
                    key={brand.name}
                    href={brand.href}
                    className="block text-sm transition-colors duration-300"
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = brand.color)}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(255,255,255,0.4)")
                    }
                  >
                    {brand.name} — {brand.tagline}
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
              <div className="space-y-3">
                {[
                  "Victoria Island, Lagos, Nigeria",
                  "+234 (0) 123 456 7890",
                  "hello@srscollection.com",
                ].map((text) => (
                  <p
                    key={text}
                    className="text-sm"
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                    }}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4
                className="text-xs tracking-[0.2em] uppercase text-white font-medium mb-6"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                Stay Updated
              </h4>
              <p
                className="text-sm mb-4"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                Exclusive offers and updates from across our collection.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 border px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  style={{
                    backgroundColor: "#1C1C1C",
                    borderColor: "#2A2A2A",
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#C8A97E")}
                  onBlur={(e) => (e.target.style.borderColor = "#2A2A2A")}
                />
                <button
                  className="px-4 transition-colors"
                  style={{ backgroundColor: "#C8A97E", color: "#0A0A0A" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#D4B88A")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#C8A97E")
                  }
                >
                  <Mail size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="gold-line mt-12 mb-8" />
          <p
            className="text-center text-xs"
            style={{
              color: "rgba(255,255,255,0.3)",
              fontFamily: "var(--font-inter), system-ui, sans-serif",
            }}
          >
            © {new Date().getFullYear()} SRS Collection. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}