"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const images = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    alt: "Gourmet dish presentation",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&q=80",
    alt: "Craft cocktails",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80",
    alt: "Restaurant ambiance",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Fine dining plate",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80",
    alt: "Chef at work",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    alt: "Signature flatbread",
    span: "col-span-2 row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-primary">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">Gallery</p>
            <h2 className="section-heading">
              A Glimpse of the <span className="text-accent italic">Experience</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <ScrollReveal
              key={i}
              delay={i * 0.08}
              variant="scaleIn"
              className={img.span}
            >
              <div className="relative w-full h-full overflow-hidden group cursor-pointer">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white text-xs tracking-[0.2em] uppercase font-sans border border-white/40 px-4 py-2">
                    View
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}