"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";

const offers = [
  {
    icon: Clock,
    title: "Happy Hour",
    subtitle: "Mon — Fri, 5PM — 7PM",
    description: "Buy one get one free on all cocktails and selected beers. Perfect post-work ritual.",
    gradient: "from-primary/20 to-accent/10",
  },
  {
    icon: Sparkles,
    title: "Lunch Special",
    subtitle: "Mon — Fri, 12PM — 3PM",
    description: "Cubano Sandwich + your choice of drink for just 40,000 UGX. A steal!",
    gradient: "from-accent/10 to-primary/20",
  },
];

export function SpecialOffers() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-muted/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Offers
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Special Deals
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto">
            Great food at even better prices. Don&apos;t miss out on our daily
            specials.
          </p>
        </div>

        {/* Offers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, staggerChildren: 0.15 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br ${offer.gradient} border border-border/50 p-8`}
            >
              {/* Decorative pulse badge */}
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1 bg-primary/20 text-primary text-xs font-medium px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  Active
                </span>
              </div>

              <offer.icon className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                {offer.title}
              </h3>
              <p className="text-accent text-sm font-medium mb-3">
                {offer.subtitle}
              </p>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {offer.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
