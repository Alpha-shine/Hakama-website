import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-products.jpg";
import jarKoko from "@/assets/product-hausa-koko.png";
import jarTomato from "@/assets/product-tomato-sauce.png";

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-earth bg-grain">
      <div className="container-page grid lg:grid-cols-12 gap-10 lg:gap-16 py-16 md:py-24 lg:py-28 items-center">
        <div className="lg:col-span-6 animate-fade-in">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-olive font-medium">
            <Leaf className="h-3.5 w-3.5" /> Heritage Recipes · Crafted in Ghana
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-balance">
            The taste of <em className="not-italic text-clay">home</em>, jarred with care.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Hakama brings authentic West African flavours into your kitchen — slow-cooked sauces and small-batch pastes
            made from ingredients sourced across the continent.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-clay hover:bg-clay-deep text-primary-foreground h-12 px-7 shadow-soft">
              <a href="#products">Shop the range <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 border-foreground/20 hover:bg-foreground/5">
              <a href="#story">Our story</a>
            </Button>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "100%", v: "Natural" },
              { k: "4", v: "Signature jars" },
              { k: "Est.", v: "Accra" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl text-clay-deep">{s.k}</dt>
                <dd className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-product aspect-[4/5] lg:aspect-[5/6]">
            <img
              src={heroImg}
              alt="Hakama African gourmet sauces and pastes arranged with fresh ingredients"
              className="h-full w-full object-cover"
              width={1600}
              height={1200}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-clay-deep/30 via-transparent to-transparent" />
          </div>
          <img
            src={jarKoko}
            alt="Hakama Hausa Koko Paste jar"
            loading="lazy"
            width={1024}
            height={1024}
            className="hidden md:block absolute -left-10 bottom-8 w-40 lg:w-52 drop-shadow-2xl animate-float"
          />
          <img
            src={jarTomato}
            alt="Hakama Homemade Tomato Sauce jar"
            loading="lazy"
            width={1024}
            height={1024}
            className="hidden md:block absolute -right-6 -top-6 w-32 lg:w-44 drop-shadow-2xl animate-float [animation-delay:1.5s]"
          />
        </div>
      </div>
    </section>
  );
};
