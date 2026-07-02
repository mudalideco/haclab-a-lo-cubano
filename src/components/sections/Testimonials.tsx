"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Sarah K.",
    location: "Kololo",
    quote:
      "Finally, authentic Cuban food in Kampala! The Cubano sandwich is incredible — tastes just like the ones in Miami. The atmosphere is warm and inviting too.",
    rating: 5,
  },
  {
    name: "James M.",
    location: "Makindye",
    quote:
      "The Ropa Vieja is life-changing. I've been back four times this month. True Cuban flavors right here in my neighborhood. A gem on Bulaimu Kibirige Road.",
    rating: 5,
  },
  {
    name: "Grace N.",
    location: "Muyenga",
    quote:
      "Best Tostones in town! My kids love the black beans and rice. We came for dinner last weekend and the live music made it unforgettable.",
    rating: 5,
  },
  {
    name: "David O.",
    location: "Bukoto",
    quote:
      "I've traveled to Havana twice and this is the real deal. The Lechón Asado brought me right back. Finally, someone in Kampala is doing Cuban food justice.",
    rating: 5,
  },
  {
    name: "Amina W.",
    location: "Ntinda",
    quote:
      "We had our team dinner here and everyone raved about the food. The Flan Cubano is a must-try. Already planning our next visit!",
    rating: 4,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goTo = (i: number) => {
    setCurrent(i);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prev = () => goTo((current - 1 + reviews.length) % reviews.length);
  const next = () => goTo((current + 1) % reviews.length);

  const review = reviews[current];

  return (
    <section
      id="reviews"
      className="py-20 md:py-28 lg:py-32 bg-muted/50"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
          <span className="w-8 h-[1px] bg-accent/60" />
          What Our Guests Say
          <span className="w-8 h-[1px] bg-accent/60" />
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-12">
          Loved by Our Community
        </h2>

        {/* Review Card */}
        <div className="relative bg-muted border border-border rounded-[var(--radius-card)] p-8 md:p-12">
          {/* Quote mark */}
          <div className="text-6xl font-heading text-primary/20 leading-none mb-4 select-none">
            &ldquo;
          </div>

          {/* Stars */}
          <div className="flex items-center justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < review.rating
                    ? "fill-accent text-accent"
                    : "text-border"
                }`}
              />
            ))}
          </div>

          {/* Quote */}
          <blockquote className="text-lg md:text-xl text-foreground/80 leading-relaxed font-body mb-8 max-w-2xl mx-auto">
            {review.quote}
          </blockquote>

          {/* Author */}
          <div>
            <div className="font-heading font-bold text-foreground text-lg">
              {review.name}
            </div>
            <div className="text-foreground/50 text-sm">{review.location}</div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-border hover:border-accent/50 text-foreground/60 hover:text-accent transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-primary w-6"
                      : "bg-border hover:bg-foreground/30"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-border hover:border-accent/50 text-foreground/60 hover:text-accent transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Rating summary */}
        <div className="mt-8 inline-flex items-center gap-3 bg-muted rounded-full px-6 py-3 border border-border">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-accent text-accent"
              />
            ))}
          </div>
          <span className="text-foreground/60 text-sm">
            4.9 average rating from our guests
          </span>
        </div>
      </div>
    </section>
  );
}
