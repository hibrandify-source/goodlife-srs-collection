"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function PrivateDiningPreview() {
  return (
    <section id="private-dining" className="section-padding bg-primary overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Side */}
          <div className="order-2 lg:order-1">
            <ScrollReveal>
              <p className="section-label mb-4">Private Dining</p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="section-heading mb-8">
                Exclusive Spaces for
                <br />
                <span className="text-accent italic">Unforgettable Moments</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-white/60 font-sans leading-relaxed mb-8">
                Whether it&apos;s an intimate celebration, a corporate dinner, or a
                milestone event, our private dining spaces offer the perfect
                setting. Enjoy bespoke menus, dedicated service, and an
                atmosphere tailored to your vision.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <div className="grid grid-cols-2 gap-6 mb-10">
                {[
                  { label: "Capacity", value: "Up to 40 guests" },
                  { label: "Bespoke Menus", value: "Fully customisable" },
                  { label: "AV Equipment", value: "Available" },
                  { label: "Dedicated Staff", value: "Personal service" },
                ].map((item) => (
                  <div key={item.label} className="border-l border-accent/30 pl-4">
                    <p className="text-accent text-sm font-sans font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-white/50 text-sm font-sans">{item.value}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Link href="/reservations" className="btn-primary">
                Enquire Now
              </Link>
            </ScrollReveal>
          </div>

          {/* Image Side */}
          <ScrollReveal variant="fadeRight" className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80"
                alt="Private dining space at Goodlife Restaurant"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full border border-accent/20 -z-10" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}