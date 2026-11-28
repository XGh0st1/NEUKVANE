import { MARQUEE_STATEMENTS } from "@/data/editorial";

export function MarqueeStrip() {
  const repeated = [...MARQUEE_STATEMENTS, ...MARQUEE_STATEMENTS];

  return (
    <div
      aria-label="House highlights"
      className="mx-auto max-w-[1440px] px-4 py-4 md:px-8"
    >
      <div className="clay-pill overflow-hidden py-3.5">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {repeated.map((statement, index) => (
            <div key={`${statement}-${index}`} className="flex items-center gap-8">
              <span className="editorial-label text-[var(--text)]">
                {statement}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--text-muted)] opacity-50"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
