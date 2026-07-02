"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SplitReveal } from "@/components/primitives/SplitReveal";

export function OurStory() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="story"
      className="py-20 md:py-28 lg:py-32 bg-muted/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
                alt="Warm Cuban restaurant dining atmosphere with ambient lighting"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Accent decoration */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent/30 rounded-[var(--radius-card)] -z-10" />
          </motion.div>

          {/* Text */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider">
              <span className="w-8 h-[1px] bg-accent/60" />
              Our Story
            </div>

            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
            >
              A Little Taste of Havana in Makindye
            </SplitReveal>

            <div className="space-y-4 text-foreground/70 text-base leading-relaxed">
              <p>
                At A Lo Cubano, we bring the soulful flavors of Cuba to
                Kampala. Every dish tells a story — from the slow-braised Ropa
                Vieja that fills your kitchen with the aroma of sofrito and
                wine, to the crispy Tostones that transport you straight to a
                sun-soaked Havana street corner.
              </p>
              <p>
                Our journey began with a love for Cuban music, the warmth of its
                people, and the vibrant, comforting food that brings everyone to
                the table. Today, we share that passion with Makindye — one
                plate at a time.
              </p>
              <p className="font-heading text-lg text-accent italic">
                We don&apos;t just cook Cuban food. We live it.{" "}
                <span className="not-italic text-primary font-bold">
                  A Lo Cubano.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
