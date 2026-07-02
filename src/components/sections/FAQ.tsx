"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do you offer vegetarian options?",
    a: "Yes! We have several vegetarian-friendly dishes including our famous Cuban Black Bean Soup, Veggie Arepas, and Yuca Frita. Many of our sides and salads can be combined for a hearty vegetarian meal.",
  },
  {
    q: "How spicy is Cuban food?",
    a: "Cuban cuisine is flavorful and aromatic rather than spicy. We rely on garlic, cumin, oregano, citrus, and sofrito — not chili heat. Our food is designed to be enjoyed by everyone, including children.",
  },
  {
    q: "Can I order delivery?",
    a: "Absolutely! Order via WhatsApp and we'll deliver within Makindye. Delivery times vary based on distance, but we aim to get your food to you within 30-45 minutes.",
  },
  {
    q: "Do you host private events?",
    a: "We'd love to host your celebration! We accommodate groups up to 40 guests. Contact us via WhatsApp or visit us in person to discuss your event.",
  },
  {
    q: "Is parking available?",
    a: "Yes, there is ample street parking available on Bulaimu Kibirige Road. We're also easily accessible by boda-boda and public transport.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left bg-muted/50 hover:bg-muted transition-colors"
      >
        <span className="font-heading font-semibold text-foreground text-sm md:text-base pr-4">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="p-5 pt-0 text-foreground/60 text-sm leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            FAQ
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Got Questions?
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto">
            Everything you need to know before your visit.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
