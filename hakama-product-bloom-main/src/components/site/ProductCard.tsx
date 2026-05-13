import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  benefits: string[];
  accent: "clay" | "olive" | "ochre" | "tomato";
};

const accentMap: Record<Product["accent"], string> = {
  clay: "bg-[hsl(14_55%_88%)]",
  olive: "bg-[hsl(80_25%_85%)]",
  ochre: "bg-[hsl(38_55%_85%)]",
  tomato: "bg-[hsl(8_55%_88%)]",
};

export const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  return (
    <article
      className="group relative rounded-[1.5rem] overflow-hidden bg-card border border-border/60 shadow-soft hover:shadow-lift transition-all duration-500 [transition-timing-function:var(--transition-smooth)] hover:-translate-y-1.5 animate-fade-in"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className={`relative ${accentMap[product.accent]} aspect-square overflow-hidden`}>
        <div className="absolute inset-0 pattern-kente opacity-40" />
        <img
          src={product.image}
          alt={`Hakama ${product.name}`}
          loading="lazy"
          width={1024}
          height={1024}
          className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-700 [transition-timing-function:var(--transition-smooth)] group-hover:scale-105 group-hover:-rotate-2 drop-shadow-xl"
        />
        <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] bg-background/80 backdrop-blur px-2.5 py-1 rounded-full text-foreground/70">
          {product.tagline}
        </span>
      </div>
      <div className="p-6 md:p-7">
        <h3 className="font-display text-2xl md:text-[1.6rem] text-foreground leading-tight">{product.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {product.benefits.map((b) => (
            <li key={b} className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-2">
          <Button className="flex-1 rounded-full bg-foreground text-background hover:bg-foreground/90 h-11">
            <ShoppingBag className="mr-2 h-4 w-4" /> Order now
          </Button>
          <Button variant="outline" className="rounded-full h-11 border-foreground/20 hover:bg-foreground/5">
            View <ArrowUpRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
};
