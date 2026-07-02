"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PartyPopper, Utensils, Truck, Star } from "lucide-react";

const features = [
  {
    icon: PartyPopper,
    title: "Events & Parties",
    description:
      "Birthdays, anniversaries, or corporate dinners — we cater events of all sizes up to 40 guests.",
  },
  {
    icon: Utensils,
    title: "Custom Menus",
    description:
      "Choose from our full menu or let us design a bespoke Cuban feast for your occasion.",
  },
  {
    icon: Truck,
    title: "Full-Service Catering",
    description:
      "We bring the full A Lo Cubano experience to your venue — setup, service, and cleanup included.",
  },
];

export function Catering() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Catering
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Bring Havana to Your Event
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto">
            Make your next gathering unforgettable with authentic Cuban flavors.
          </p>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mb-10"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-muted border border-border rounded-[var(--radius-card)] p-8 text-center hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border border-border rounded-[var(--radius-card)] p-8 md:p-12 text-center"
        >
          <Star className="w-8 h-8 text-accent mx-auto mb-4" />
          <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
            Ready to Plan Your Event?
          </h3>
          <p className="text-foreground/60 mb-6 max-w-lg mx-auto">
            Call or WhatsApp us to discuss your catering needs. We&apos;ll create
            a menu that wows your guests.
          </p>
          <a
            href="https://wa.me/256773202174?text=Hi%20A%20Lo%20Cubano!%20I'm%20interested%20in%20your%20catering%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-full font-medium transition-all duration-200"
          >
            <PartyPopper className="w-4 h-4" />
            Inquire About Catering
          </a>
        </motion.div>
      </div>
    </section>
  );
}
