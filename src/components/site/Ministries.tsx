import { Users, Heart, Crown, Baby, Music, BookOpen, Star, Shield } from "lucide-react";

const ministries = [
  {
    icon: Users,
    name: "Royal Youth",
    desc: "Igniting the next generation with purpose, identity and prophetic fire.",
  },
  {
    icon: Baby,
    name: "Royal Child",
    desc: "Where children discover God's love through joy, story and the wonder of His presence.",
  },
  {
    icon: Heart,
    name: "Vehivavy Mendrika",
    desc: "A sisterhood of virtuous women rising in prayer, dignity and the grace of God.",
  },
  {
    icon: Crown,
    name: "Lehilahy Mahatoky",
    desc: "Forging faithful men: kings, fathers and pillars grounded in the Word and covenant.",
  },
  {
    icon: Star,
    name: "Kintana Mamiratra",
    desc: "Shining stars raised to radiate God's glory in every sphere of life and society.",
  },
  {
    icon: Shield,
    name: "Zanaka",
    desc: "The inner circle of sons and daughters shaped in the spirit and character of the man of God.",
  },
  {
    icon: Music,
    name: "Choir & Worship",
    desc: "Carriers of Heaven's sound, ushering His people into the throne room through praise.",
  },
  {
    icon: BookOpen,
    name: "Disciple",
    desc: "Rooted in the Word and equipped for the call, a school of lifelong formation and apostolic sending.",
  },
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
  Eight vibrant tribes within one royal family, each with a divine call, each opening its arms wide to you.
</p>
        </div>
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/15">
          {ministries.map((m) => (
            <article
              key={m.name}
              className="group flex flex-col bg-midnight-deep p-10 hover:bg-card transition-all duration-500"
            >
              <div className="w-14 h-14 border border-primary/40 flex items-center justify-center text-primary mb-6 group-hover:bg-gradient-gold group-hover:text-primary-foreground group-hover:border-transparent transition-all duration-500">
                <m.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl text-ivory mb-3">{m.name}</h3>
              <p className="text-stone leading-relaxed text-sm">{m.desc}</p>
              <a
                href="#contact"
                className="mt-auto pt-6 inline-block text-xs uppercase tracking-[0.25em] text-primary border-b border-primary/30 pb-1 hover:border-primary transition-colors self-start"
              >
                Join This Tribe
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};