"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wifi,
  Car,
  Shield,
  Waves,
  UtensilsCrossed,
  Dumbbell,
  MapPin,
  ArrowRight,
  Sparkles,
  Building2,
  Star,
  Check,
  Phone,
  Mail,
} from "lucide-react";

const properties = [
  {
    name: "The Seattle Residences & Spa",
    tagline: "Luxury Redefined",
    description:
      "A flagship property offering premium serviced apartments with world-class spa facilities. Elegant interiors, breathtaking views, and an unmatched lifestyle experience in Victoria Island.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    features: [
      "Fully Serviced Apartments",
      "Seattle Spa On-Site",
      "Rooftop Pool",
      "24/7 Concierge",
      "Fitness Centre",
      "Fine Dining Access",
    ],
  },
  {
    name: "Pier Harbour Residences & Spa",
    tagline: "Waterfront Living",
    description:
      "Sophisticated waterfront residences at the iconic Pier Harbour. Home to The Good Life Restaurant, Pier Harbour Spa, and a vibrant poolside experience — where every day feels like a retreat.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    features: [
      "Waterfront Location",
      "Pier Harbour Spa",
      "The Good Life Restaurant",
      "Poolside Lounge",
      "Secure Parking",
      "Smart Home Technology",
    ],
  },
  {
    name: "City Hall by SRS",
    tagline: "Urban Sophistication",
    description:
      "Modern, stylish apartments in the heart of Lagos's business district. Designed for professionals and travellers who demand comfort, convenience, and connectivity without compromise.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    features: [
      "Central Business Location",
      "Contemporary Design",
      "High-Speed WiFi",
      "Meeting Facilities",
      "Gym Access",
      "Airport Transfers Available",
    ],
  },
];

const amenities = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Car, label: "Secure Parking" },
  { icon: Shield, label: "24/7 Security" },
  { icon: Waves, label: "Swimming Pool" },
  { icon: UtensilsCrossed, label: "Restaurant Access" },
  { icon: Dumbbell, label: "Fitness Centre" },
  { icon: Sparkles, label: "Spa & Wellness" },
  { icon: Building2, label: "Concierge Service" },
];

export default function ApartmentsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0A0A0A]" />
        </div>

        <div className="absolute top-28 left-8 md:left-16 w-16 h-16 border-t border-l" style={{ borderColor: "rgba(126,168,200,0.3)" }} />
        <div className="absolute top-28 right-8 md:right-16 w-16 h-16 border-t border-r" style={{ borderColor: "rgba(126,168,200,0.3)" }} />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            SRS Collection
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 0.95 }}
          >
            Luxury
            <br />
            <span className="italic" style={{ color: "#7EA8C8" }}>
              Residences
            </span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="w-32 h-[1px] mx-auto mb-6"
            style={{ backgroundColor: "#7EA8C8" }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Three exceptional properties across Lagos&apos;s most prestigious addresses.
            <br className="hidden md:block" />
            Premium serviced apartments where luxury meets the comfort of home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#properties" className="btn-primary" style={{ backgroundColor: "#7EA8C8" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#93B8D4")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7EA8C8")}
            >
              Explore Properties
            </a>
            <a href="#contact" className="btn-outline" style={{ borderColor: "#7EA8C8", color: "#7EA8C8" }}>
              Book a Stay
            </a>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Our Properties
              </p>
              <h2 className="text-3xl md:text-5xl text-white mb-8" style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 1.1 }}>
                Three Addresses,
                <br />
                One Standard of{" "}
                <span className="italic" style={{ color: "#7EA8C8" }}>Excellence</span>
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Each SRS Collection property is thoughtfully designed to offer a distinct
                living experience — from waterfront elegance to urban sophistication —
                all united by our commitment to luxury, comfort, and exceptional service.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Properties */}
      <section id="properties" className="pb-24 md:pb-32">
        <div className="container-custom space-y-20 md:space-y-32">
          {properties.map((property, i) => (
            <motion.div
              key={property.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                {/* Image */}
                <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent" />
                  </div>
                  <div
                    className={`absolute ${i % 2 === 1 ? "-top-4 -right-4" : "-bottom-4 -right-4"} w-full h-full border -z-10`}
                    style={{ borderColor: "rgba(126,168,200,0.15)" }}
                  />
                  {/* Property number */}
                  <div className="absolute top-6 left-6">
                    <span
                      className="text-6xl font-bold"
                      style={{ color: "rgba(126,168,200,0.15)", fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      0{i + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <span
                    className="text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 mb-4 inline-block"
                    style={{
                      color: "#7EA8C8",
                      backgroundColor: "rgba(126,168,200,0.1)",
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                    }}
                  >
                    {property.tagline}
                  </span>

                  <h3
                    className="text-3xl md:text-4xl text-white mb-4 mt-3"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 1.15 }}
                  >
                    {property.name}
                  </h3>

                  <p
                    className="text-base leading-relaxed mb-8"
                    style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    {property.description}
                  </p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {property.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check size={14} style={{ color: "#7EA8C8" }} />
                        <span
                          className="text-sm"
                          style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase transition-all duration-300"
                    style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.gap = "12px")}
                    onMouseLeave={(e) => (e.currentTarget.style.gap = "8px")}
                  >
                    <span>Enquire About This Property</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Amenities
            </p>
            <h2 className="text-3xl md:text-5xl text-white" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Everything You{" "}
              <span className="italic" style={{ color: "#7EA8C8" }}>Need</span>
            </h2>
            <p className="text-base mt-4 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Every SRS property comes equipped with premium amenities designed to make your stay effortless and luxurious.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {amenities.map((amenity, i) => (
              <motion.div
                key={amenity.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="text-center p-6 border transition-all duration-300 hover:border-[#7EA8C8]/30"
                style={{ borderColor: "#2A2A2A" }}
              >
                <amenity.icon size={28} className="mx-auto mb-3" style={{ color: "#7EA8C8" }} />
                <p className="text-xs tracking-[0.1em] uppercase" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  {amenity.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SRS Ecosystem */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              The SRS Experience
            </p>
            <h2 className="text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              More Than Just a Stay
            </h2>
            <p className="text-base max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              As an SRS Apartments guest, you have exclusive access to our entire collection of luxury experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                brand: "The Good Life Restaurant",
                desc: "Exclusive dining privileges and room service from our award-winning kitchen",
                href: "/",
                color: "#C8A97E",
                icon: UtensilsCrossed,
              },
              {
                brand: "SRS Wellness",
                desc: "Complimentary spa access and wellness packages for extended-stay guests",
                href: "/wellness",
                color: "#97C87E",
                icon: Star,
              },
            ].map((promo) => (
              <Link
                key={promo.brand}
                href={promo.href}
                className="group flex items-center gap-6 p-6 border transition-all duration-500"
                style={{ borderColor: "#2A2A2A", backgroundColor: "#141414" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${promo.color}40`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#2A2A2A")}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${promo.color}15` }}>
                  <promo.icon size={20} style={{ color: promo.color }} />
                </div>
                <div>
                  <h4 className="text-white text-lg mb-1" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                    {promo.brand}
                  </h4>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    {promo.desc}
                  </p>
                </div>
                <ArrowRight size={18} className="ml-auto transition-transform duration-300 group-hover:translate-x-2" style={{ color: promo.color }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80)" }} />
          <div className="absolute inset-0 bg-[#0A0A0A]/90" />
        </div>

        <div className="relative z-10 container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Book Your Stay
            </p>
            <h2 className="text-4xl md:text-6xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Your Home in{" "}
              <span className="italic" style={{ color: "#7EA8C8" }}>Lagos</span>{" "}
              Awaits
            </h2>
            <p className="text-base max-w-lg mx-auto mb-10" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Whether it&apos;s a short stay or a long-term residence, we&apos;ll find
              the perfect apartment for you across our three exceptional properties.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a href="mailto:reservations@srscollection.com" className="btn-primary" style={{ backgroundColor: "#7EA8C8" }}>
                <Mail size={16} className="mr-2" /> Email Us
              </a>
              <a href="tel:+2349116307214" className="btn-outline" style={{ borderColor: "#7EA8C8", color: "#7EA8C8" }}>
                <Phone size={16} className="mr-2" /> +234 911 630 7214
              </a>
            </div>

            {/* Properties quick list */}
            <div className="grid md:grid-cols-3 gap-6 mt-8 max-w-3xl mx-auto">
              {properties.map((p) => (
                <div key={p.name} className="p-4 border text-center" style={{ borderColor: "#2A2A2A" }}>
                  <MapPin size={16} className="mx-auto mb-2" style={{ color: "#7EA8C8" }} />
                  <p className="text-sm text-white" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                    {p.name}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back to SRS */}
      <section className="py-12" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom text-center">
          <Link href="/srs" className="text-sm tracking-[0.2em] uppercase transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#7EA8C8")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
          >
            ← Back to SRS Collection
          </Link>
        </div>
      </section>
    </div>
  );
}