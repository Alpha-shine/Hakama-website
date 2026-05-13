import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#products", label: "Products" },
  { href: "#story", label: "Our Story" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="container-page flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full bg-gradient-warm grid place-items-center text-primary-foreground font-display font-bold">
            M
          </span>
          <span className="font-display text-xl tracking-tight">Meera</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button
            asChild
            variant="default"
            className="rounded-full bg-clay hover:bg-clay-deep text-primary-foreground"
          >
            <a href="#products">Shop now</a>
          </Button>
        </div>
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/60 bg-background animate-fade-in">
          <div className="container-page py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-foreground/80"
              >
                {l.label}
              </a>
            ))}
            <Button
              asChild
              className="rounded-full bg-clay hover:bg-clay-deep text-primary-foreground"
            >
              <a href="#products">Shop now</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
