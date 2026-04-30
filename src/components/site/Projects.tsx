import mission from "@/assets/mission.jpg";
import worship from "@/assets/worship.jpg";

const projects = [
  { tag: "In Progress", title: "The Royal Sanctuary", desc: "A 3,000-seat house of worship rising in the heart of the city — a permanent home for revival.", progress: 64, img: worship },
  { tag: "Active", title: "Hope Orphanage", desc: "Shelter, schooling and love for 80+ children rescued from the streets.", progress: 82, img: mission },
  { tag: "Launching 2026", title: "Mercy Medical Outreach", desc: "Free clinics across rural villages — healing bodies as we share the Gospel.", progress: 28, img: mission },
];

export const Projects = () => {
  return (
    <section id="projects" className="relative py-32 bg-midnight-deep">
      <div className="container-prose">
        <div className="max-w-2xl reveal">
          <p className="eyebrow">Our Projects</p>
          <h2 className="mt-6 text-4xl md:text-6xl text-ivory text-balance">
            Building <span className="italic gold-text">a legacy</span> beyond walls.
          </h2>
          <p className="mt-6 text-stone text-lg leading-relaxed">
            From sanctuaries to schools, orphanages to outreaches — these are the kingdom initiatives our family is building together.
          </p>
        </div>

        <div className="mt-20 space-y-8">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="reveal group grid md:grid-cols-12 gap-8 items-center bg-card border border-primary/15 hover:border-primary/40 p-6 md:p-8 transition-all duration-500"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="md:col-span-5 relative overflow-hidden h-64 md:h-72">
                <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-4 left-4 bg-gradient-gold text-primary-foreground text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 font-medium">
                  {p.tag}
                </span>
              </div>
              <div className="md:col-span-7 md:pr-8">
                <h3 className="font-display text-3xl md:text-4xl text-ivory mb-4">{p.title}</h3>
                <p className="text-stone leading-relaxed mb-8">{p.desc}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs uppercase tracking-[0.2em]">
                    <span className="text-stone">Funded</span>
                    <span className="text-primary">{p.progress}%</span>
                  </div>
                  <div className="h-1 bg-royal overflow-hidden">
                    <div
                      className="h-full bg-gradient-gold transition-all duration-1000"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>

                <a href="#donate" className="inline-block mt-6 text-xs uppercase tracking-[0.25em] text-primary border-b border-primary/40 pb-1 hover:border-primary transition-colors">
                  Partner With This Project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
