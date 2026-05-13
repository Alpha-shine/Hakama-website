export const Footer = () => (
  <footer className="border-t border-border/60 bg-background">
    <div className="container-page py-12 grid md:grid-cols-3 gap-8 items-start">
      <div>
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full bg-gradient-warm grid place-items-center text-primary-foreground font-display font-bold">H</span>
          <span className="font-display text-xl">Hakama</span>
        </div>
        <p className="mt-4 text-sm text-muted-foreground max-w-xs">
          Hakama Company Limited — heritage African flavours, jarred for modern kitchens.
        </p>
      </div>
      <div className="text-sm">
        <h4 className="font-display text-base mb-3">Visit</h4>
        <p className="text-muted-foreground">Accra, Ghana</p>
        <p className="text-muted-foreground">hello@hakamafoods.com</p>
      </div>
      <div className="text-sm">
        <h4 className="font-display text-base mb-3">Follow</h4>
        <div className="flex gap-4 text-muted-foreground">
          <a href="#" className="hover:text-foreground">Instagram</a>
          <a href="#" className="hover:text-foreground">Facebook</a>
          <a href="#" className="hover:text-foreground">TikTok</a>
        </div>
      </div>
    </div>
    <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
      © {new Date().getFullYear()} Hakama Company Limited. All rights reserved.
    </div>
  </footer>
);
