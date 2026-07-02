"use client";

import { useState } from "react";
import { CalendarDays, Users, Send, Clock, User, Phone } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

export function ReservationForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <section id="reserve" className="py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-muted rounded-[var(--radius-card)] border border-border p-12">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Reservation Request Sent!
            </h2>
            <p className="text-foreground/60 mb-6">
              Thank you, {form.name}! We&apos;ll confirm your table via WhatsApp
              shortly. See you at A Lo Cubano!
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({
                  name: "",
                  phone: "",
                  date: "",
                  time: "",
                  guests: "2",
                  requests: "",
                });
              }}
              className="text-accent hover:text-primary transition-colors text-sm underline"
            >
              Make another reservation
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reserve" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Reserve a Table
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Book Your Experience
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto">
            Ready to dine with us? Reserve your table and we&apos;ll have
            everything ready for you.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-muted border border-border rounded-[var(--radius-card)] p-8 md:p-12 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                <User className="w-3.5 h-3.5 inline mr-1.5 text-accent" />
                Your Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-primary transition-colors"
                placeholder="Enter your name"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                <Phone className="w-3.5 h-3.5 inline mr-1.5 text-accent" />
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-primary transition-colors"
                placeholder="+256 XXX XXX XXX"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                <CalendarDays className="w-3.5 h-3.5 inline mr-1.5 text-accent" />
                Date
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors [color-scheme:dark]"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                <Clock className="w-3.5 h-3.5 inline mr-1.5 text-accent" />
                Time
              </label>
              <select
                required
                value={form.time}
                onChange={(e) => update("time", e.target.value)}
                className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
              >
                <option value="">Select time</option>
                <option value="12:00">12:00 PM</option>
                <option value="13:00">1:00 PM</option>
                <option value="14:00">2:00 PM</option>
                <option value="17:00">5:00 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="21:00">9:00 PM</option>
              </select>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                <Users className="w-3.5 h-3.5 inline mr-1.5 text-accent" />
                Guests
              </label>
              <select
                value={form.guests}
                onChange={(e) => update("guests", e.target.value)}
                className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
                <option value="9">8+ Guests (Large Party)</option>
              </select>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              Special Requests
            </label>
            <textarea
              value={form.requests}
              onChange={(e) => update("requests", e.target.value)}
              rows={3}
              className="w-full bg-bg-main border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Allergies, celebrations, seating preferences..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Request Reservation
              </>
            )}
          </button>

          <p className="text-xs text-foreground/40 text-center">
            We&apos;ll confirm your reservation via WhatsApp within 30 minutes.
          </p>
        </form>
      </div>
    </section>
  );
}
