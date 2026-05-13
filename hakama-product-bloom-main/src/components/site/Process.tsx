import { Sprout, Flame, PackageCheck } from "lucide-react";
const steps = [
  { icon: Sprout, title: "Sourced", text: "Direct from cooperatives across Ghana, Nigeria and Côte d'Ivoire." },
  { icon: Flame, title: "Slow-cooked", text: "Open-pot, small-batch reductions — never industrial shortcuts." },
  { icon: PackageCheck, title: "Sealed fresh", text: "Hand-jarred at peak flavour, with nothing artificial added." },
];
export const Process = () => (
  <section id="process" className="py-20 md:py-28 bg-foreground text-background">
    <div className="container-page">
      <div className="max-w-xl">
        <span className="text-xs uppercase tracking-[0.25em] text-ochre font-medium">The Process</span>
        <h2 className="mt-3 font-display text-4xl md:text-5xl text-balance leading-[1.05]">
          From farm pot to your pantry.
        </h2>
      </div>
      <div className="mt-14 grid md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <div key={s.title} className="rounded-2xl border border-background/15 p-7 hover:border-ochre/60 transition-colors">
            <div className="flex items-center justify-between">
              <s.icon className="h-7 w-7 text-ochre" />
              <span className="font-display text-sm text-background/40">0{i + 1}</span>
            </div>
            <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
            <p className="mt-2 text-background/70 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
