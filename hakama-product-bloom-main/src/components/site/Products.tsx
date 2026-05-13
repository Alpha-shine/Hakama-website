import koko from "@/assets/product-hausa-koko.png";
import agushie from "@/assets/product-agushie.png";
import palmnut from "@/assets/product-palmnut.png";
import tomato from "@/assets/product-tomato-sauce.png";
import { ProductCard, type Product } from "./ProductCard";

const products: Product[] = [
  {
    id: "hausa-koko",
    name: "Hausa Koko Paste",
    tagline: "Spiced millet",
    description: "A warming Northern Ghanaian breakfast paste, ready in minutes — millet, ginger, cloves and chili in perfect balance.",
    image: koko,
    benefits: ["High fibre", "Plant-based", "Naturally spiced"],
    accent: "clay",
  },
  {
    id: "agushie",
    name: "Agushie Mix",
    tagline: "Melon seed",
    description: "Stone-ground egusi seed blend that thickens stews and soups with a velvety, nutty richness.",
    image: agushie,
    benefits: ["Protein-rich", "Stone-ground", "Authentic"],
    accent: "olive",
  },
  {
    id: "palmnut",
    name: "Palmnut Soup Base",
    tagline: "Slow-cooked",
    description: "Pressed palm fruit reduced into a deep, silky base — the soul of Abenkwan, ready to simmer with your protein of choice.",
    image: palmnut,
    benefits: ["No preservatives", "Vegan", "Heritage recipe"],
    accent: "ochre",
  },
  {
    id: "tomato-sauce",
    name: "Homemade Tomato Sauce",
    tagline: "Vine-ripened",
    description: "Sun-ripened tomatoes, scotch bonnets and aromatic herbs slow-cooked in small batches — your stew, jeloff, or pasta starter.",
    image: tomato,
    benefits: ["Small batch", "Bold flavour", "Versatile"],
    accent: "tomato",
  },
];

export const Products = () => (
  <section id="products" className="py-20 md:py-28 bg-background">
    <div className="container-page">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.25em] text-clay font-medium">The Range</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl text-balance leading-[1.05]">
            Four jars. <em className="not-italic text-olive">Endless meals.</em>
          </h2>
        </div>
        <p className="md:max-w-sm text-muted-foreground">
          Each Hakama jar is a shortcut to slow-cooked flavour — built around a single hero ingredient,
          finished by your hands.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
        {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </div>
  </section>
);
