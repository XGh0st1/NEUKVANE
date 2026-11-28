"use client";

import { useState } from "react";
import { MapPin, Clock, Mail, Check } from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { Button } from "@/components/ui/Button";

const SALONS = [
  {
    city: "Paris Flagship & Atelier",
    address: "14 Rue Saint-Honoré, 75001 Paris",
    hours: "Mon – Sat · 10:30 – 19:30",
    email: "paris@neukvane.atelier",
  },
  {
    city: "Mumbai Private Salon",
    address: "Rampart Row, Kala Ghoda, Mumbai 400001",
    hours: "Tue – Sun · 11:00 – 20:00",
    email: "mumbai@neukvane.atelier",
  },
  {
    city: "New York Showroom",
    address: "118 Mercer Street, SoHo, NY 10012",
    hours: "By Private Appointment",
    email: "newyork@neukvane.atelier",
  },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const pushToast = useMaisonStore((s) => s.pushToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    pushToast({
      title: "Concierge Request Received",
      description: "A NEUKVANE client advisor will reply shortly.",
      variant: "accent",
    });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-32 pb-24 md:px-8">
      <div className="clay-card p-8 md:p-12">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Client Services & Private Salons
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
          Contact the Atelier
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          {SALONS.map((salon) => (
            <div key={salon.city} className="clay-card p-6 md:p-7">
              <p className="editorial-label text-[var(--text)]">
                {salon.city}
              </p>
              <div className="mt-4 space-y-2.5 text-sm text-[var(--text-muted)]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text)]" />
                  <span>{salon.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text)]" />
                  <span>{salon.hours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text)]" />
                  <span>{salon.email}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <div className="clay-card p-6 md:p-10">
            <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
              Private Fitting or Inquiry
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold">
              Speak with an Advisor
            </h2>

            {sent ? (
              <div className="clay-inset mt-8 flex items-center gap-3 rounded-2xl p-6 text-sm font-semibold text-[var(--text)]">
                <Check className="h-5 w-5" />
                Thank you. Your inquiry has been logged for our salon
                concierge.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-xs">
                    <span className="editorial-label text-[var(--text-muted)]">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                    />
                  </label>
                  <label className="space-y-2 text-xs">
                    <span className="editorial-label text-[var(--text-muted)]">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Preferred Salon
                  </span>
                  <select className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none">
                    <option>Paris — Rue Saint-Honoré</option>
                    <option>Mumbai — Kala Ghoda</option>
                    <option>New York — Mercer Street</option>
                    <option>Virtual Bespoke Consultation</option>
                  </select>
                </label>

                <label className="block space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Message
                  </span>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us which piece or private fitting date you have in mind..."
                    className="clay-inset w-full rounded-3xl p-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>

                <Button type="submit" variant="primary" size="lg">
                  Send Concierge Inquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
