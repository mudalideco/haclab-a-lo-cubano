"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function ChefsCorner() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
              <span className="w-8 h-[1px] bg-accent/60" />
              Chef&apos;s Corner
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Where Passion Meets{" "}
              <span className="text-primary">the Palette</span>
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed">
              <p>
                Behind every plate at A Lo Cubano is a dedication to
                authenticity. Our chefs trained in the heart of Havana, learning
                the art of slow-cooking, the balance of citrus and garlic, and
                the secrets that make Cuban cuisine so beloved worldwide.
              </p>
              <p>
                Every morning starts with fresh sofrito — the sacred trinity of
                garlic, onion, and bell pepper that forms the soul of our
                cooking. From the slow-simmered black beans to the perfectly
                pressed Cubano sandwiches, every detail matters.
              </p>
              <p className="font-heading text-lg text-accent italic">
                We don&apos;t take shortcuts. Cuban food demands patience, and
                that&apos;s a virtue we embrace in every dish we serve.
              </p>
            </div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 md:order-2 relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-card)]">
              <img
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop"
                alt="Chef preparing authentic Cuban cuisine in the kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-accent/20 rounded-[var(--radius-card)] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
