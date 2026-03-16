"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Users, Calendar, Utensils } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM", "9:30 PM",
];

const occasions = [
  "Casual Dining",
  "Birthday",
  "Anniversary",
  "Business Dinner",
  "Date Night",
  "Celebration",
  "Other",
];

export default function ReservationsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    requests: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary" />
        </div>
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-label mb-4"
          >
            Reservations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-5xl md:text-7xl text-white"
          >
            Reserve Your Table
          </motion.h1>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-primary">
        <div className="container-custom max-w-3xl">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ScrollReveal>
                  <div className="text-center mb-12">
                    <p className="text-white/50 font-sans leading-relaxed max-w-lg mx-auto">
                      Complete the form below and we&apos;ll confirm your reservation
                      via email or phone within 2 hours.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Date, Time, Guests Row */}
                    <div className="grid md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          <Calendar size={14} className="inline mr-2 text-accent" />
                          Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          required
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          <Clock size={14} className="inline mr-2 text-accent" />
                          Time
                        </label>
                        <select
                          name="time"
                          value={form.time}
                          onChange={handleChange}
                          required
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors appearance-none"
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          <Users size={14} className="inline mr-2 text-accent" />
                          Guests
                        </label>
                        <select
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                          required
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors appearance-none"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n.toString()}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                          <option value="13+">13+ (Private Dining)</option>
                        </select>
                      </div>
                    </div>

                    {/* Personal Info */}
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          placeholder="+234"
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                          <Utensils size={14} className="inline mr-2 text-accent" />
                          Occasion
                        </label>
                        <select
                          name="occasion"
                          value={form.occasion}
                          onChange={handleChange}
                          className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors appearance-none"
                        >
                          <option value="">Select (optional)</option>
                          {occasions.map((occ) => (
                            <option key={occ} value={occ}>
                              {occ}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-white/40 font-sans mb-2">
                        Special Requests
                      </label>
                      <textarea
                        name="requests"
                        value={form.requests}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Dietary requirements, seating preferences, special arrangements..."
                        className="w-full bg-secondary border border-border text-white px-4 py-3.5 font-sans text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20 resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <div className="text-center pt-4">
                      <button type="submit" className="btn-primary w-full sm:w-auto">
                        Confirm Reservation
                      </button>
                      <p className="text-white/30 text-xs font-sans mt-4">
                        We&apos;ll confirm your reservation within 2 hours
                      </p>
                    </div>
                  </form>
                </ScrollReveal>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-8">
                  <Check size={40} className="text-accent" />
                </div>
                <h2 className="font-serif text-4xl text-white mb-4">
                  Reservation Received
                </h2>
                <p className="text-white/50 font-sans max-w-md mx-auto mb-4 leading-relaxed">
                  Thank you, <span className="text-accent">{form.name}</span>. We&apos;ve
                  received your reservation request for{" "}
                  <span className="text-white/80">
                    {form.guests} {parseInt(form.guests) === 1 ? "guest" : "guests"}
                  </span>{" "}
                  on{" "}
                  <span className="text-white/80">{form.date}</span> at{" "}
                  <span className="text-white/80">{form.time}</span>.
                </p>
                <p className="text-white/40 font-sans text-sm mb-10">
                  We&apos;ll send a confirmation to{" "}
                  <span className="text-accent">{form.email}</span> shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      date: "",
                      time: "",
                      guests: "2",
                      occasion: "",
                      requests: "",
                    });
                  }}
                  className="btn-outline"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "Opening Hours",
                lines: ["Mon–Thu: 12pm – 11pm", "Fri–Sat: 12pm – 1am", "Sun: 12pm – 10pm"],
              },
              {
                icon: Users,
                title: "Large Parties",
                lines: [
                  "For groups of 13+",
                  "please enquire about our",
                  "private dining options",
                ],
              },
              {
                icon: Utensils,
                title: "Dress Code",
                lines: ["Smart casual", "No shorts or slippers", "Elegance appreciated"],
              },
            ].map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 0.1}>
                <div className="bg-card border border-border p-8 text-center">
                  <card.icon size={24} className="text-accent mx-auto mb-4" />
                  <h3 className="font-serif text-xl text-white mb-4">{card.title}</h3>
                  {card.lines.map((line, j) => (
                    <p key={j} className="text-white/40 text-sm font-sans">
                      {line}
                    </p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}