"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: 50, suffix: "+", label: "Authentic Cuban Recipes" },
  { value: 1000, suffix: "+", label: "Happy Customers Served" },
  { value: 5, suffix: "+", label: "Years of Passion" },
  { isStar: true, label: "Customer Rating" },
];

function StatItem({ stat }: { stat: (typeof stats)[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-2">
        {"isStar" in stat ? (
          <span>4.9★</span>
        ) : (
          isInView && (
            <CountUp
              end={stat.value!}
              suffix={stat.suffix}
              duration={2.5}
              enableScrollSpy
            />
          )
        )}
        {"isStar" in stat && !isInView && <span>0</span>}
        {!("isStar" in stat) && !isInView && <span>0{stat.suffix}</span>}
      </div>
      <div className="text-sm md:text-base text-foreground/60 font-body">
        {stat.label}
      </div>
    </div>
  );
}

export function StatsBar() {
  return (
    <section className="py-12 md:py-16 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
