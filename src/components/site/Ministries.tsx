import { Users, Heart, Crown, Baby, Music, Globe2 } from "lucide-react";

const ministries = [
  { icon: Users, name: "Royal Youth", desc: "Igniting the next generation with purpose, identity and prophetic fire." },
  { icon: Heart, name: "Women of Grace", desc: "A sisterhood of prayer, healing and rising into divine femininity." },
  { icon: Crown, name: "Men of Valor", desc: "Forging kings, fathers and warriors after God's own heart." },
  { icon: Baby, name: "Little Crowns", desc: "Where children encounter Jesus through joy, story and song." },
  { icon: Music, name: "Choir & Worship", desc: "Carriers of the sound of Heaven, leading His people into His presence." },
  { icon: Globe2, name: "Evangelism & Missions", desc: "Taking the Gospel to streets, prisons, hospitals and unreached nations." },
];

export const Ministries = () => {
  return (
    <section id="ministries" className="relative py-32 bg-gradient-royal">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="eyebrow justify-center">Our Ministries</p>
          <h2 className="mt-6 text-4xl md:text-6xl text-ivory text-balance">
            A place for <span className="italic gold-text">every soul</span>.
          </h2>
          <p className="mt-6 text-stone text-lg">
            Six vibrant tribes within one royal family — each with a divine call, each opening its arms wide to you.
          </p>
        </div>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary/15">
          {ministries.map((m, i) => (
            <article
              key={m.name}
              className="reveal group bg-midnight-deep p-10 hover:bg-card transition-all duration-500"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-14 h-14 border border-primary/40 flex items-center justify-center text-primary mb-6 group-hover:bg-gradient-gold group-hover:text-primary-foreground group-hover:border-transparent transition-all duration-500">
                <m.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl text-ivory mb-3">{m.name}</h3>
              <p className="text-stone leading-relaxed text-sm">{m.desc}</p>
              <a href="#contact" className="inline-block mt-6 text-xs uppercase tracking-[0.25em] text-primary border-b border-primary/30 pb-1 hover:border-primary transition-colors">
                Join This Tribe
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
