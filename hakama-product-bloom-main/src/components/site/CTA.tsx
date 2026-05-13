import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
export const CTA = () => (
  <section id="contact" className="py-20 md:py-28">
    <div className="container-page">
      <div className="rounded-[2rem] bg-gradient-warm text-primary-foreground p-10 md:p-16 shadow-product relative overflow-hidden">
        <div className="absolute inset-0 pattern-kente opacity-20" />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance">
            Bring Hakama into your kitchen.
          </h2>
          <p className="mt-5 text-lg text-primary-foreground/85">
            Stock our jars in your store, or order direct for your home pantry. We ship across Ghana
            and to select international partners.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="rounded-full bg-background text-foreground hover:bg-background/90 h-12 px-7">
              Order now <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-12 px-7 border-background/40 bg-transparent text-primary-foreground hover:bg-background/10">
              Wholesale enquiries
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
