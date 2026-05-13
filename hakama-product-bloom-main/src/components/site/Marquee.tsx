const items = ["Small batch", "Heritage recipes", "No preservatives", "Sourced in Africa", "Made in Ghana", "Family-owned"];
export const Marquee = () => (
  <div className="border-y border-border/60 bg-clay-deep text-primary-foreground overflow-hidden">
    <div className="flex animate-marquee whitespace-nowrap py-4">
      {[...items, ...items, ...items].map((t, i) => (
        <span key={i} className="mx-8 font-display text-lg md:text-xl tracking-wide opacity-90">
          {t} <span className="mx-8 text-ochre">✦</span>
        </span>
      ))}
    </div>
  </div>
);
