"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const dishes = [
  {
    name: "Ropa Vieja",
    price: "45,000 UGX",
    description:
      "Shredded beef slow-cooked in a rich tomato-wine sauce with bell peppers, onions, and garlic. Served with fluffy white rice, black beans, and sweet plantains.",
    tagline: "Our signature — 8 hours of love.",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Cubano Sandwich",
    price: "35,000 UGX",
    description:
      "The classic pressed sandwich layered with roast pork, ham, Swiss cheese, pickles, and yellow mustard on Cuban bread.",
    tagline: "The real deal, just like in Little Havana.",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Tostones con Mojo",
    price: "18,000 UGX",
    description:
      "Twice-fried green plantain chips, crushed and fried to golden perfection. Served with our house-made garlic mojo dipping sauce.",
    tagline: "Crispy, golden, unforgettable.",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export function SignatureDishes() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="signature" className="py-20 md:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Signature Dishes
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Our Most Loved Creations
          </h2>
          <p className="mt-4 text-foreground/60 max-w-2xl mx-auto">
            Every dish is crafted with passion, using traditional Cuban recipes
            passed down through generations.
          </p>
        </div>

        {/* Dishes Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {dishes.map((dish, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group relative bg-muted rounded-[var(--radius-card)] overflow-hidden border border-border hover:border-primary/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {dish.name}
                  </h3>
                  <span className="text-accent font-heading font-semibold text-sm whitespace-nowrap ml-2">
                    {dish.price}
                  </span>
                </div>
                <p className="text-foreground/60 text-sm leading-relaxed mb-3">
                  {dish.description}
                </p>
                <p className="text-primary/80 text-sm italic font-medium">
                  &ldquo;{dish.tagline}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
