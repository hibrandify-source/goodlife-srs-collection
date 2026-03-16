"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Droplets,
  Dumbbell,
  Waves,
  Leaf,
  Clock,
  ArrowRight,
  Check,
  Star,
  UtensilsCrossed,
  Home,
  Phone,
  Mail,
  Sparkles,
} from "lucide-react";

const wellnessCategories = [
  {
    icon: Sparkles,
    name: "Spa & Rejuvenation",
    description:
      "Luxury skincare with Biologique Recherche and holistic therapies by Apples & Oranges — Nigeria's premier total body therapy spa. Therapeutic massages, rejuvenating facials, detoxifying scrubs, and signature spa journeys.",
    color: "#97C87E",
  },
  {
    icon: Dumbbell,
    name: "Fitness & Movement",
    description:
      "State-of-the-art Fitness Centres with the latest cardio and strength training machines. Expert personal trainers, HIIT classes, yoga, and personalised one-on-one sessions.",
    color: "#7EA8C8",
  },
  {
    icon: Waves,
    name: "Water Wellness",
    description:
      "Crystal-clear outdoor pools across all SRS properties. Open 24 hours — from invigorating morning dips to tranquil evening swims under the stars.",
    color: "#C8A97E",
  },
  {
    icon: Leaf,
    name: "Wellness Rituals",
    description:
      "Thermal suite featuring aromatic steam rooms, dry saunas, and lifestyle showers. Complete rejuvenation designed to elevate your well-being.",
    color: "#C87EA8",
  },
];

const spaHighlights = [
  "Therapeutic Massages",
  "Rejuvenating Facials",
  "Detoxifying Body Scrubs",
  "Signature Spa Journeys",
  "Biologique Recherche Skincare",
  "Apples & Oranges Therapies",
  "Aromatic Steam Rooms",
  "Dry Saunas",
  "Private Treatment Rooms",
  "Private Showers in Each Room",
];

const membershipPerks = [
  "5% off yoga classes",
  "VIP invitations to all SRS events",
  "10% discount on couple memberships",
  "10% discount at The Good Life Restaurant",
  "Exclusive access to gym and pool facilities",
  "A choice of 1 Swedish massage or Brightness Rebalancing Facial",
];

export default function WellnessPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0A0A0A]" />
        </div>

        <div className="absolute top-28 left-8 md:left-16 w-16 h-16 border-t border-l" style={{ borderColor: "rgba(151,200,126,0.3)" }} />
        <div className="absolute top-28 right-8 md:right-16 w-16 h-16 border-t border-r" style={{ borderColor: "rgba(151,200,126,0.3)" }} />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: "#97C87E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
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
            Discover Wellness
            <br />
            <span className="italic" style={{ color: "#97C87E" }}>Redefined</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="w-32 h-[1px] mx-auto mb-6"
            style={{ backgroundColor: "#97C87E" }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Spa &amp; rejuvenation, fitness, water wellness, and holistic rituals —
            <br className="hidden md:block" />
            your sanctuary for total well-being at SRS Collection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#services" className="btn-primary" style={{ backgroundColor: "#97C87E" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A8D48F")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#97C87E")}
            >
              Explore Services
            </a>
            <a href="#membership" className="btn-outline" style={{ borderColor: "#97C87E", color: "#97C87E" }}>
              View Memberships
            </a>
          </motion.div>
        </div>
      </section>

      {/* Wellness Categories */}
      <section id="services" className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#97C87E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Our Pillars
            </p>
            <h2 className="text-3xl md:text-5xl text-white" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Four Pillars of{" "}
              <span className="italic" style={{ color: "#97C87E" }}>Well-Being</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {wellnessCategories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group p-8 border transition-all duration-500 cursor-pointer"
                style={{ backgroundColor: "#141414", borderColor: "#2A2A2A" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${cat.color}40`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#2A2A2A")}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${cat.color}15` }}>
                    <cat.icon size={24} style={{ color: cat.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-3 group-hover:text-[#97C87E] transition-colors" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                      {cat.name}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                      {cat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Spa & Wellness Detail */}
      <section className="section-padding" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80"
                  alt="SRS Spa Treatment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border -z-10" style={{ borderColor: "rgba(151,200,126,0.15)" }} />
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#97C87E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  Spa &amp; Wellness
                </p>
                <h2 className="text-3xl md:text-5xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 1.1 }}>
                  The True Luxury
                  <br />
                  <span className="italic" style={{ color: "#97C87E" }}>Experience</span>
                </h2>
                <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  Home to two exceptional sanctuaries — <strong className="text-white/80">Seattle Spa</strong> and{" "}
                  <strong className="text-white/80">Pier Harbour Spa</strong>. Indulge in luxury skincare with
                  Biologique Recherche or experience holistic therapies by Apples &amp; Oranges,
                  Nigeria&apos;s premier total body therapy spa.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {spaHighlights.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check size={14} style={{ color: "#97C87E" }} />
                      <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#book" className="btn-primary" style={{ backgroundColor: "#97C87E" }}>
                    Reserve Your Spa Experience
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Fitness */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7EA8C8", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  Fitness Centre
                </p>
                <h2 className="text-3xl md:text-5xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 1.1 }}>
                  Elevate Your{" "}
                  <span className="italic" style={{ color: "#7EA8C8" }}>Wellness Journey</span>
                </h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  Stay active at our state-of-the-art Fitness Centres, available across all
                  SRS Collection properties. Each centre features the latest cardio and strength
                  training machines, along with a wide range of weight training equipment.
                </p>
                <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  Expert personal trainers are always on hand for fitness evaluations and
                  personalised coaching sessions. Choose from cardio workouts, HIIT classes,
                  yoga, and bespoke one-on-one sessions.
                </p>
                <a href="#book" className="btn-outline" style={{ borderColor: "#7EA8C8", color: "#7EA8C8" }}>
                  Book a Personal Training Session
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                  alt="SRS Fitness Centre"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-full h-full border -z-10" style={{ borderColor: "rgba(126,168,200,0.15)" }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pool */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=1920&q=80)" }} />
          <div className="absolute inset-0 bg-[#0A0A0A]/80" />
        </div>
        <div className="relative z-10 container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#C8A97E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Pool
              </p>
              <h2 className="text-3xl md:text-5xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Serenity in Every{" "}
                <span className="italic" style={{ color: "#C8A97E" }}>Splash</span>
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Crystal-clear outdoor pools across all SRS Collection properties. Each pool
                offers a serene oasis amidst the vibrant cityscape, inviting you to unwind
                and rejuvenate.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Open <strong className="text-white/90">24 hours</strong> — whether you seek an invigorating morning dip,
                a relaxing afternoon by the water, or a tranquil evening swim under
                the stars.
              </p>
              <a href="#book" className="btn-primary" style={{ backgroundColor: "#C8A97E" }}>
                Plan Your Poolside Experience
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Packages */}
      <section id="membership" className="section-padding" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#97C87E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Wellness Packages
            </p>
            <h2 className="text-3xl md:text-5xl text-white" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Membership{" "}
              <span className="italic" style={{ color: "#97C87E" }}>Plans</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Monthly */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 border transition-all duration-500 hover:border-[#97C87E]/30"
              style={{ backgroundColor: "#1C1C1C", borderColor: "#2A2A2A" }}
            >
              <span className="text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 inline-block mb-4" style={{ color: "#97C87E", backgroundColor: "rgba(151,200,126,0.1)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Per Month
              </span>
              <h3 className="text-2xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Monthly Package
              </h3>
              <div className="space-y-3 mb-8">
                {membershipPerks.map((perk) => (
                  <div key={perk} className="flex items-start gap-3">
                    <Check size={14} className="mt-1 flex-shrink-0" style={{ color: "#97C87E" }} />
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
              <a href="#book" className="btn-outline w-full justify-center" style={{ borderColor: "#97C87E", color: "#97C87E" }}>
                Enquire
              </a>
            </motion.div>

            {/* Bi-Annual */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8 border relative overflow-hidden transition-all duration-500"
              style={{ backgroundColor: "#1C1C1C", borderColor: "#97C87E40" }}
            >
              {/* Recommended badge */}
              <div className="absolute top-0 right-0 px-4 py-1" style={{ backgroundColor: "#97C87E" }}>
                <span className="text-[10px] tracking-[0.15em] uppercase font-medium" style={{ color: "#0A0A0A", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                  Best Value
                </span>
              </div>

              <span className="text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 inline-block mb-4" style={{ color: "#97C87E", backgroundColor: "rgba(151,200,126,0.1)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Bi-Annual
              </span>
              <h3 className="text-2xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                6-Month Package
              </h3>
              <div className="space-y-3 mb-4">
                {membershipPerks.map((perk) => (
                  <div key={perk} className="flex items-start gap-3">
                    <Check size={14} className="mt-1 flex-shrink-0" style={{ color: "#97C87E" }} />
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
              {/* Extra perks for bi-annual */}
              <div className="space-y-3 mb-8 pt-3 border-t" style={{ borderColor: "#2A2A2A" }}>
                <div className="flex items-start gap-3">
                  <Check size={14} className="mt-1 flex-shrink-0" style={{ color: "#C8A97E" }} />
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    Private room access once a year (twice for 1-year subscribers)
                  </span>
                </div>
              </div>
              <a href="#book" className="btn-primary w-full justify-center" style={{ backgroundColor: "#97C87E" }}>
                Get Started
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="book" className="section-padding">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#97C87E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Ready to Begin?
            </p>
            <h2 className="text-4xl md:text-6xl text-white mb-6" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Book Your{" "}
              <span className="italic" style={{ color: "#97C87E" }}>Wellness</span>{" "}
              Experience
            </h2>
            <p className="text-base max-w-lg mx-auto mb-10" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Contact us to schedule a personalised wellness experience, book a membership,
              or enquire about our treatment menu.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a href="mailto:wellness@srscollection.com" className="btn-primary" style={{ backgroundColor: "#97C87E" }}>
                <Mail size={16} className="mr-2" /> Book Now
              </a>
              <a href="tel:+2349116307214" className="btn-outline" style={{ borderColor: "#97C87E", color: "#97C87E" }}>
                <Phone size={16} className="mr-2" /> Call Us
              </a>
            </div>

            {/* Hours */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              {[
                { label: "Mon — Fri", value: "9am — 9pm" },
                { label: "Saturday", value: "10am — 8pm" },
                { label: "Sunday", value: "10am — 6pm" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "#97C87E", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    {item.label}
                  </p>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Spa Locations */}
            <div className="grid md:grid-cols-2 gap-6 mt-14 max-w-2xl mx-auto">
              {[
                { name: "Seattle Spa", location: "The Seattle Residences" },
                { name: "Pier Harbour Spa", location: "Pier Harbour Residences" },
              ].map((spa) => (
                <div key={spa.name} className="p-5 border text-center" style={{ borderColor: "#2A2A2A" }}>
                  <Sparkles size={18} className="mx-auto mb-2" style={{ color: "#97C87E" }} />
                  <p className="text-white text-lg mb-1" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                    {spa.name}
                  </p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    {spa.location}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cross-promotion */}
      <section className="py-16" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom">
          <div className="text-center mb-10">
            <p className="text-xs tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Part of SRS Collection
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                brand: "The Good Life Restaurant",
                desc: "10% dining discount for wellness members — nourish your body after your session",
                href: "/",
                color: "#C8A97E",
                icon: UtensilsCrossed,
              },
              {
                brand: "SRS Apartments",
                desc: "Exclusive wellness packages and spa access for apartment residents",
                href: "/apartments",
                color: "#7EA8C8",
                icon: Home,
              },
            ].map((promo) => (
              <Link
                key={promo.brand}
                href={promo.href}
                className="group flex items-center gap-6 p-6 border transition-all duration-500"
                style={{ borderColor: "#2A2A2A", backgroundColor: "#1C1C1C" }}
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

          <div className="text-center mt-10">
            <Link href="/srs" className="text-sm tracking-[0.2em] uppercase transition-colors duration-300"
              style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#97C87E")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
            >
              ← Back to SRS Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}