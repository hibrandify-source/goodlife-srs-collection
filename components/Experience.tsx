"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

function Counter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 8, suffix: "+", label: "Years of Excellence" },
  { value: 150, suffix: "+", label: "Menu Creations" },
  { value: 50000, suffix: "+", label: "Guests Served" },
  { value: 4.8, suffix: "★", label: "Average Rating" },
];

export default function Experience() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Parallax Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="relative z-10 container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">The Experience</p>
            <h2 className="section-heading">
              Crafted with <span className="text-accent italic">Passion</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.15} variant="fadeUp">
              <div className="text-center">
                <p className="font-serif text-4xl md:text-5xl lg:text-6xl text-accent mb-3">
                  {stat.value % 1 !== 0 ? (
                    /* Handle decimal numbers like 4.8 — just show them directly */
                    <span>{stat.value}{stat.suffix}</span>
                  ) : (
                    <Counter end={stat.value} suffix={stat.suffix} />
                  )}
                </p>
                <div className="w-8 h-[1px] bg-accent/40 mx-auto mb-3" />
                <p className="text-white/50 text-xs tracking-[0.2em] uppercase font-sans">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}