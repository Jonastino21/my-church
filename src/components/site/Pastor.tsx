import pastor from "@/assets/pastor.jpg";

export const Pastor = () => {
  return (
    <section id="pastor" className="relative py-32 bg-midnight-deep overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial-gold opacity-60" />
      <div className="container-prose relative">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          <div className="lg:col-span-2 reveal">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="absolute -top-6 -left-6 w-full h-full border border-primary/40" />
              <img
                src={pastor}
                alt="Pastor Daniel Okoye, Senior Pastor of Royal Chapel"
                loading="lazy"
                width={1024}
                height={1024}
                className="relative w-full aspect-square object-cover shadow-deep grayscale-[0.15] hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-3 reveal">
            <p className="eyebrow">Senior Pastor</p>
            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl text-ivory leading-tight">
              Pastor <span className="italic gold-text">Daniel Okoye</span>
            </h2>
            <div className="ornament my-8 max-w-xs" />
            <p className="text-lg text-stone leading-relaxed">
              For over two decades, Pastor Daniel has shepherded Royal Chapel with a rare blend of pastoral tenderness and prophetic fire. Trained in theology and consecrated through years of intercession, he carries a mandate to raise an end-time generation that is both Word-rooted and Spirit-led.
            </p>
            <p className="mt-6 text-stone leading-relaxed">
              Alongside his wife Min. Grace, he ministers across nations — yet his greatest joy remains the local altar where every soul matters and every name is known.
            </p>

            <blockquote className="mt-10 pl-6 border-l-2 border-primary font-display text-2xl italic text-ivory/90 leading-snug">
              “Royal Chapel is not a building. It is a living altar where God still speaks, still heals, still saves.”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};
