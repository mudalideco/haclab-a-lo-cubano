"use client";

import { MapPin, Clock, Car } from "lucide-react";

export function LocationHours() {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Visit Us
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Find Us in Makindye
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-[var(--radius-card)] overflow-hidden border border-border h-[350px] md:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7585!2d32.5742!3d-0.3095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc9a5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sMakindye%2C%20Kampala!5e0!3m2!1sen!2sug!4v1"
              width="100%"
              height="100%"
              style={{ minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="A Lo Cubano location on Bulaimu Kibirige Road, Makindye"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">
                  Address
                </h3>
                <p className="text-foreground/60 text-sm">
                  Bulaimu Kibirige Road
                  <br />
                  Makindye, Kampala, Uganda
                </p>
                <a
                  href="https://maps.google.com/?q=Bulaimu+Kibirige+Road+Makindye+Kampala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-accent text-sm hover:text-primary transition-colors"
                >
                  Get directions →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">
                  Opening Hours
                </h3>
                <div className="text-foreground/60 text-sm space-y-1">
                  <p>Monday — Saturday: 11:00 AM — 10:00 PM</p>
                  <p>Sunday: 12:00 PM — 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Car className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">
                  Parking
                </h3>
                <p className="text-foreground/60 text-sm">
                  Ample street parking available on Bulaimu Kibirige Road.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
