import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[82vh] flex-col items-center justify-center px-4 pt-28 pb-16 text-center">
      <div className="clay-card max-w-xl p-10 md:p-14">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Archive Error · 404
        </span>
        <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Piece Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
          The archival garment or editorial page you are seeking is no longer in
          this room. Return to the NEUKVANE salon to view the active collection.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild variant="primary" size="lg">
            <Link href="/shop">Explore Collection</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
