"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

const dishes = [
  {
    name: "Suya-Spiced Prawns",
    description: "Tiger prawns, suya spice blend, plantain purée, micro herbs",
    price: "₦18,500",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
    tag: "Signature",
  },
  {
    name: "Wagyu Tenderloin",
    description: "Australian wagyu, jollof reduction, grilled asparagus, bone marrow butter",
    price: "₦45,000",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    tag: "Chef's Choice",
  },
  {
    name: "Pan-Seared Sea Bass",
    description: "Atlantic sea bass, coconut curry velouté, crispy yam, pickled onions",
    price: "₦28,000",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80",
    tag: "Popular",
  },
  {
    name: "Chocolate & Plantain Fondant",
    description: "Dark chocolate fondant, caramelised plantain, vanilla bean ice cream",
    price: "₦12,000",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
    tag: "Dessert",
  },
];

export default function MenuPreview() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <ScrollReveal>
            <p className="section-label mb-4">The Menu</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="section-heading mb-6">
              A Taste of <span className="text-accent italic">Goodlife</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-white/50 font-sans max-w-xl mx-auto">
              Explore our carefully curated selection of dishes that celebrate
              the best of contemporary African cuisine.
            </p>
          </ScrollReveal>
        </div>

        {/* Dishes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {dishes.map((dish, i) => (
            <ScrollReveal key={dish.name} delay={i * 0.1} variant="fadeUp">
              <div className="group cursor-pointer">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden mb-5">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent/90 text-primary text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 font-sans font-medium">
                      {dish.tag}
                    </span>
                  </div>

                  {/* Price on hover */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="font-serif text-2xl text-accent">
                      {dish.price}
                    </span>
                  </div>
                </div>

                {/* Text */}
                <h3 className="font-serif text-xl text-white mb-2 group-hover:text-accent transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-white/40 text-sm font-sans leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-14 md:mt-20">
            <Link href="/menu" className="btn-outline">
              View Full Menu
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}