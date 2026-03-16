"use client";

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function ReservationCTA() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="relative z-10 container-custom text-center">
        <ScrollReveal>
          <p className="section-label mb-6">Make a Reservation</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            Your Table
            <br />
            <span className="text-accent italic">Awaits</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="w-20 h-[1px] bg-accent mx-auto mb-8" />
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-white/60 font-sans text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Join us for an evening of exceptional cuisine, impeccable service,
            and an atmosphere designed for life&apos;s finest moments.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/reservations" className="btn-primary">
              Reserve Now
            </Link>
            <a href="tel:+2341234567890" className="btn-outline">
              Call Us
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {[
              { label: "Mon — Thu", value: "12pm — 11pm" },
              { label: "Fri — Sat", value: "12pm — 1am" },
              { label: "Sunday", value: "12pm — 10pm" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <p className="text-accent text-xs tracking-[0.2em] uppercase font-sans mb-1">
                  {item.label}
                </p>
                <p className="text-white/70 font-sans text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}