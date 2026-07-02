"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MessageCircle, Package, Bike, Store } from "lucide-react";

const features = [
  { icon: Package, label: "Pickup" },
  { icon: Bike, label: "Delivery" },
  { icon: Store, label: "Dine-in" },
];

export function WhatsAppOrder() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(".animate-in");
      if (targets.length === 0) return;
      gsap.from(targets, {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-bg-main to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Header */}
        <div className="animate-in">
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-primary uppercase tracking-wider">
              Order Now
            </span>
          </div>
        </div>

        <h2 className="animate-in font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          Craving Cuban?
        </h2>

        <p className="animate-in text-lg text-foreground/70 mb-8 max-w-lg mx-auto">
          Order now for pickup or delivery. Same passion, anywhere in Makindye.
        </p>

        {/* Features */}
        <div className="animate-in flex items-center justify-center gap-6 mb-10">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="flex items-center gap-2 text-foreground/60 text-sm"
            >
              <feature.icon className="w-4 h-4 text-accent" />
              <span>{feature.label}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="animate-in">
          <a
            href="https://wa.me/256773202174?text=Hi%20A%20Lo%20Cubano!%20I'd%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#22c55e] text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-200 shadow-lg shadow-[#25D366]/25 hover:shadow-[#25D366]/40 hover:scale-105"
          >
            <MessageCircle className="w-6 h-6" />
            Order on WhatsApp →
          </a>
        </div>

        <p className="animate-in text-xs text-foreground/40 mt-4">
          Quick response • Easy ordering • Pay on pickup/delivery
        </p>
      </div>
    </section>
  );
}
