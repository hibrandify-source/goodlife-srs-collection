"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    role: "Food Critic, Lagos Eats",
    text: "Goodlife redefines fine dining in Lagos. The suya-spiced prawns alone are worth the visit. Every dish tells a story of heritage meeting innovation. This is the future of Nigerian cuisine.",
    rating: 5,
  },
  {
    name: "Emeka & Chioma Nwosu",
    role: "Anniversary Dinner",
    text: "We celebrated our 10th anniversary at Goodlife and it was absolutely perfect. The private dining room, the bespoke menu, the impeccable service — every detail was thoughtfully curated. We'll be back every year.",
    rating: 5,
  },
  {
    name: "Tunde Adeyemi",
    role: "Regular Guest",
    text: "I've dined at restaurants across London, Dubai, and New York. Goodlife holds its own against any of them. The ambiance, the cocktails, the attention to detail — Lagos should be proud of this gem.",
    rating: 5,
  },
  {
    name: "Funke Akindele-Richards",
    role: "Private Event Host",
    text: "Hosted a corporate dinner for 30 guests. The team went above and beyond. Our clients were thoroughly impressed. The food was exquisite and the service was world-class.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">Testimonials</p>
            <h2 className="section-heading">
              What Our <span className="text-accent italic">Guests</span> Say
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="relative">
            {/* Quote mark */}
            <div className="text-center mb-8">
              <span className="font-serif text-8xl text-accent/20 leading-none">&ldquo;</span>
            </div>

            {/* Testimonial Content */}
            <div className="min-h-[200px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="font-sans text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
                    {testimonials[current].text}
                  </p>

                  {/* Author */}
                  <div>
                    <p className="font-serif text-xl text-white">
                      {testimonials[current].name}
                    </p>
                    <p className="text-accent text-sm font-sans mt-1">
                      {testimonials[current].role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-6 mt-12">
              <button
                onClick={prev}
                className="w-12 h-12 border border-border rounded-full flex items-center justify-center text-white/60 hover:border-accent hover:text-accent transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-[3px] rounded-full transition-all duration-500 ${
                      i === current ? "w-8 bg-accent" : "w-3 bg-white/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-12 h-12 border border-border rounded-full flex items-center justify-center text-white/60 hover:border-accent hover:text-accent transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}