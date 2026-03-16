"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section className="section-padding bg-primary overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <ScrollReveal variant="fadeLeft" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Signature dish at Goodlife Restaurant"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/20 -z-10" />
          </ScrollReveal>

          {/* Text Side */}
          <div className="lg:pl-4">
            <ScrollReveal>
              <p className="section-label mb-4">Our Story</p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="section-heading mb-8">
                Where Every Meal
                <br />
                <span className="text-accent italic">Tells a Story</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-5 text-white/60 font-sans text-base leading-relaxed">
                <p>
                  Goodlife Restaurant is more than a dining destination — it&apos;s an
                  experience crafted for those who appreciate the finer things.
                  Nestled in Lagos, we bring together the bold, vibrant
                  flavours of contemporary African cuisine with world-class
                  culinary technique.
                </p>
                <p>
                  Every dish is a celebration of our heritage, reimagined with
                  modern artistry. From our carefully curated ingredients to
                  our intimate atmosphere, every detail is designed to make
                  your time with us extraordinary.
                </p>
                <p>
                  Whether you&apos;re joining us for an intimate dinner, a
                  celebration, or a night out with friends, Goodlife is where
                  Lagos comes to experience the good life.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="mt-10 flex items-center gap-8">
                <div>
                  <p className="font-serif text-4xl text-accent">2018</p>
                  <p className="text-white/40 text-xs tracking-[0.2em] uppercase mt-1">
                    Established
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-border" />
                <div>
                  <p className="font-serif text-4xl text-accent">Lagos</p>
                  <p className="text-white/40 text-xs tracking-[0.2em] uppercase mt-1">
                    Nigeria
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}