import { Play, Clock } from "lucide-react";
import bible from "@/assets/bible.jpg";
import worship from "@/assets/worship.jpg";
import choir from "@/assets/choir.jpg";

const sermons = [
  { title: "The Throne Room of Grace", pastor: "Pastor Daniel Okoye", date: "Apr 21, 2026", duration: "48 min", img: bible, featured: true },
  { title: "Walking in Prophetic Authority", pastor: "Pastor Daniel Okoye", date: "Apr 14, 2026", duration: "42 min", img: worship },
  { title: "When Heaven Sings With Us", pastor: "Min. Sarah Bensa", date: "Apr 07, 2026", duration: "39 min", img: choir },
];

export const Sermons = () => {
  return (
    <section id="sermons" className="relative py-32 bg-gradient-royal">
      <div className="container-prose">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 reveal">
          <div>
            <p className="eyebrow">Sermons & Teachings</p>
            <h2 className="mt-6 text-4xl md:text-6xl text-ivory text-balance max-w-2xl">
              Be fed by <span className="italic gold-text">the Word</span>.
            </h2>
          </div>
          <a href="#" className="text-primary text-sm uppercase tracking-[0.25em] hover:text-gold-bright transition-colors border-b border-primary/40 pb-1 self-start">
            View All Messages →
          </a>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {sermons.map((s, i) => (
            <article
              key={s.title}
              className={`reveal group relative overflow-hidden bg-card border border-primary/15 hover:border-primary/50 transition-all duration-500 ${
                s.featured ? "lg:row-span-2 lg:col-span-1" : ""
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={`relative overflow-hidden ${s.featured ? "h-[400px] lg:h-[520px]" : "h-56"}`}>
                <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep via-midnight-deep/30 to-transparent" />
                <button aria-label="Play sermon" className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center shadow-gold transition-transform group-hover:scale-110">
                    <Play size={22} fill="currentColor" className="ml-1" />
                  </span>
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-stone uppercase tracking-wider mb-4">
                  <span>{s.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={12} />{s.duration}</span>
                </div>
                <h3 className={`font-display text-ivory leading-tight mb-3 ${s.featured ? "text-3xl" : "text-2xl"}`}>{s.title}</h3>
                <p className="text-primary text-sm">{s.pastor}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
