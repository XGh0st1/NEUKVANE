"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { Button } from "@/components/ui/Button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const pushToast = useMaisonStore((s) => s.pushToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    pushToast({
      title: "Private Dispatch Confirmed",
      description: "You will receive preview invitations ahead of public release.",
      variant: "accent",
    });
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-8 md:py-16">
      <div className="clay-card mx-auto max-w-4xl p-8 text-center md:p-14">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Private Salon Dispatch
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          Receive Atelier Previews
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
          Invitations to private trunk shows in Paris, Mumbai, and New York,
          alongside early access to numbered archival editions.
        </p>

        {submitted ? (
          <div className="clay-inset mt-8 inline-flex items-center gap-2.5 rounded-full px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text)]">
            <Check className="h-4 w-4" />
            Registered for Private Previews
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@domain.com"
              aria-label="Email address for private dispatch"
              className="clay-inset h-12 flex-1 rounded-full px-5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:outline-none"
            />
            <Button type="submit" variant="primary" size="lg" className="h-12">
              Join
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
