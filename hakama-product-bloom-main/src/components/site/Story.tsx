export const Story = () => (
  <section id="story" className="py-20 md:py-28 bg-gradient-earth bg-grain">
    <div className="container-page grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5">
        <span className="text-xs uppercase tracking-[0.25em] text-olive font-medium">Our Story</span>
        <h2 className="mt-3 font-display text-4xl md:text-5xl text-balance leading-[1.05]">
          Built on grandmother's pots and pestles.
        </h2>
      </div>
      <div className="lg:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
        <p>
          Hakama Company Limited started in a family kitchen in Accra — born from the simple wish to put the
          richness of traditional African cooking within everyone's reach, anywhere in the world.
        </p>
        <p>
          We work directly with smallholder farmers, mill our own seeds, and slow-cook every base in
          small batches. No shortcuts, no preservatives. Just the flavours we grew up on, ready when you are.
        </p>
      </div>
    </div>
  </section>
);
