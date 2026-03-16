"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0A0A0A]" />
      </div>

      <div className="absolute top-28 left-8 md:left-16 w-16 h-16 border-t border-l border-[#C8A97E]/30" />
      <div className="absolute top-28 right-8 md:right-16 w-16 h-16 border-t border-r border-[#C8A97E]/30" />
      <div className="absolute bottom-20 left-8 md:left-16 w-16 h-16 border-b border-l border-[#C8A97E]/30" />
      <div className="absolute bottom-20 right-8 md:right-16 w-16 h-16 border-b border-r border-[#C8A97E]/30" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="section-label mb-4"
        >
          Estd. 2018
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-2"
        >
          <span
            className="text-sm md:text-base tracking-[0.5em] uppercase"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontFamily: "var(--font-inter), system-ui, sans-serif",
            }}
          >
            T H E
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-2 tracking-[0.08em]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 0.9 }}
        >
          GOOD LIFE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-xs md:text-sm tracking-[0.5em] uppercase mb-6"
          style={{
            color: "#C8A97E",
            fontFamily: "var(--font-inter), system-ui, sans-serif",
          }}
        >
          R E S T A U R A N T
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.0 }}
          className="w-32 h-[1px] bg-[#C8A97E] mx-auto mb-6"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{
            color: "rgba(255,255,255,0.7)",
            fontFamily: "var(--font-inter), system-ui, sans-serif",
          }}
        >
          Contemporary cuisine meets world-class hospitality at Pier Harbour,
          <br className="hidden md:block" />
          Victoria Island, Lagos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/reservations" className="btn-primary">
            Reserve Your Table
          </Link>
          <Link href="/menu" className="btn-outline">
            Explore Our Menu
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
        >
          Scroll
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={18} className="text-[#C8A97E]" />
        </motion.div>
      </motion.div>
    </section>
  );
}