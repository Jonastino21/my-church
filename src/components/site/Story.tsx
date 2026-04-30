import worship from "@/assets/worship.jpg";

const pillars = [
  { n: "01", title: "Vision", body: "To raise a generation that walks in the fullness of God's calling, transforming cities and nations through the unshakable Gospel of Christ." },
  { n: "02", title: "Mission", body: "To love, equip and send disciples — establishing a house of prayer, worship and revival accessible to every soul that seeks Him." },
  { n: "03", title: "Values", body: "Reverence in worship. Excellence in service. Compassion in community. Boldness in faith. Integrity in all things." },
];

export const Story = () => {
  return (
    <section id="story" className="relative py-32 bg-gradient-royal overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-30" />
      <div className="container-prose relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="reveal">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-2xl" />
              <img
                src={worship}
                alt="Royal Chapel congregation in worship"
                loading="lazy"
                width={1600}
                height={1100}
                className="relative w-full h-[560px] object-cover shadow-deep border border-primary/20"
              />
              <div className="absolute -bottom-8 -right-8 hidden md:block bg-midnight-deep border border-primary/30 px-8 py-6 shadow-gold">
                <div className="font-display text-5xl gold-text">25+</div>
                <div className="text-xs uppercase tracking-[0.25em] text-stone mt-1">Years of Faith</div>
              </div>
            </div>
          </div>

          <div className="reveal">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl text-ivory leading-tight text-balance">
              A house built on <span className="italic gold-text">unwavering faith</span>.
            </h2>
            <p className="mt-8 text-lg text-stone leading-relaxed">
              Royal Chapel was born from a single, holy desire — to create a sanctuary where every heart, regardless of past or present, could encounter the living God. For more than two decades, our doors have remained open, our altar lit, and our worship undimmed.
            </p>

            <div className="mt-12 space-y-8">
              {pillars.map((p) => (
                <div key={p.n} className="group flex gap-6 pb-8 border-b border-primary/15 last:border-0">
                  <div className="font-display text-3xl text-primary/60 group-hover:text-primary transition-colors">{p.n}</div>
                  <div>
                    <h3 className="text-2xl text-ivory mb-2">{p.title}</h3>
                    <p className="text-stone leading-relaxed">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
