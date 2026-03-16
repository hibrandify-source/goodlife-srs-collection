"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Music, Clock, Wine } from "lucide-react";

export default function FridayNightGrill() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/85" />
      </div>

      <div className="relative z-10 container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-4">Every Friday</p>
            <h2
              className="text-4xl md:text-6xl text-white mb-2"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 1.1 }}
            >
              Friday Night
              <br />
              <span className="italic" style={{ color: "#C8A97E" }}>
                Grill
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-4 mt-4 mb-8">
              {[
                { icon: Music, text: "Live Band" },
                { icon: Wine, text: "Poolside" },
                { icon: Clock, text: "Pier Harbour" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 px-4 py-2 border"
                  style={{ borderColor: "#2A2A2A" }}
                >
                  <item.icon size={14} style={{ color: "#C8A97E" }} />
                  <span
                    className="text-xs tracking-[0.15em] uppercase"
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <p
              className="text-base leading-relaxed mb-8"
              style={{
                color: "rgba(255,255,255,0.5)",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
              }}
            >
              Join us every Friday at The Good Life Pool Side for an unforgettable
              evening of live music, premium grills, and craft cocktails under
              the Lagos sky.
            </p>

            <Link href="/reservations" className="btn-primary">
              Reserve Your Spot
            </Link>
          </motion.div>

          {/* Right — Offers */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            <div
              className="p-8 border text-center"
              style={{ borderColor: "#C8A97E30", backgroundColor: "#C8A97E08" }}
            >
              <p
                className="text-5xl md:text-6xl font-bold mb-2"
                style={{
                  color: "#C8A97E",
                  fontFamily: "var(--font-playfair), Georgia, serif",
                }}
              >
                15%
              </p>
              <p
                className="text-xs tracking-[0.15em] uppercase mb-4"
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                off Food &amp; Drinks
              </p>
              <div className="w-8 h-[1px] bg-[#C8A97E]/30 mx-auto mb-3" />
              <p
                className="text-sm"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                7 pm — 9 pm
              </p>
            </div>

            <div
              className="p-8 border text-center"
              style={{ borderColor: "#C8A97E30", backgroundColor: "#C8A97E08" }}
            >
              <p
                className="text-3xl md:text-4xl mb-2"
                style={{
                  color: "#C8A97E",
                  fontFamily: "var(--font-playfair), Georgia, serif",
                }}
              >
                Free
              </p>
              <p
                className="text-xs tracking-[0.15em] uppercase mb-4"
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                Welcome Cocktail
              </p>
              <div className="w-8 h-[1px] bg-[#C8A97E]/30 mx-auto mb-3" />
              <p
                className="text-sm"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                }}
              >
                Happy Hour 7 pm — 8 pm
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}