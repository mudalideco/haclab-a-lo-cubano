"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { UtensilsCrossed } from "lucide-react";
import { MagneticButton } from "@/components/primitives/MagneticButton";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1600&auto=format&fit=crop",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split headline animation
      const headline = textRef.current?.querySelector("h1");
      if (headline) {
        const chars = headline.textContent?.split("");
        if (chars) {
          headline.innerHTML = chars
            .map((c) =>
              c === " " ? " " : `<span class="inline-block">${c}</span>`
            )
            .join("");
          const spans = headline.querySelectorAll("span");
          gsap.from(spans, {
            yPercent: 110,
            opacity: 0,
            stagger: 0.04,
            duration: 1.1,
            ease: "power4.out",
            delay: 0.3,
          });
        }
      }

      // Subtitle fade up
      const subtitle = textRef.current?.querySelector("p");
      if (subtitle) {
        gsap.from(subtitle, {
          y: 30,
          opacity: 0,
          duration: 1,
          delay: 1,
          ease: "power3.out",
        });
      }

      // CTAs
      if (ctaRef.current) {
        gsap.from(ctaRef.current.children, {
          y: 20,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          delay: 1.5,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGES[0]}
          alt="Cuban restaurant interior with warm ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-main/90 via-bg-main/70 to-bg-main/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-transparent to-bg-main/40" />
      </div>

      {/* Decorative accent line */}
      <div className="absolute top-1/3 left-0 w-24 h-1 bg-accent/60 hidden lg:block" />
      <div className="absolute bottom-1/3 right-0 w-24 h-1 bg-accent/60 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div ref={textRef} className="mb-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <UtensilsCrossed className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium text-accent uppercase tracking-wider">
              Authentic Cuban Cuisine
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-tight mb-6">
            Cuban Flavors in{" "}
            <span className="text-primary">the Heart</span> of Kampala
          </h1>

          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto font-body leading-relaxed">
            Authentic Cuban cuisine on Bulaimu Kibirige Road — where every meal
            tells a story, every flavor sings, and every guest leaves with a
            smile.
          </p>
        </div>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-full text-base font-medium transition-all duration-200 shadow-lg shadow-primary/20"
            >
              Explore Our Menu
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="https://wa.me/256773202174?text=Hi%20A%20Lo%20Cubano!%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-accent/50 text-accent hover:bg-accent/10 px-8 py-3.5 rounded-full text-base font-medium transition-all duration-200"
            >
              Order on WhatsApp
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-foreground/40 uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-5 h-8 border border-foreground/20 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-accent/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
