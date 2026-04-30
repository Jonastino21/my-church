const services = [
  { day: "Sunday", name: "Glory Service", time: "9:00 AM & 11:00 AM", desc: "Our main weekly worship — anointed praise, the preached Word, and Holy Communion." },
  { day: "Wednesday", name: "Word & Prayer", time: "7:00 PM", desc: "Midweek teaching, intercession and a deep dive into the Scriptures." },
  { day: "Friday", name: "Royal Encounter", time: "8:00 PM", desc: "A night of worship, deliverance, prophecy and the manifest presence of God." },
];

export const Programs = () => {
  return (
    <section id="programs" className="relative py-32 bg-midnight-deep">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="eyebrow justify-center">Our Programs</p>
          <h2 className="mt-6 text-4xl md:text-6xl text-ivory text-balance">
            Gather with us, <span className="italic gold-text">weekly</span>.
          </h2>
          <p className="mt-6 text-stone text-lg leading-relaxed">
            Every service is an invitation — to encounter, to be restored, to be sent.
          </p>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <article
              key={s.day}
              className="reveal group relative bg-card border border-primary/15 p-10 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-gold"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-xs uppercase tracking-[0.3em] text-primary mb-6">{s.day}</div>
              <h3 className="font-display text-3xl text-ivory mb-3">{s.name}</h3>
              <div className="font-display text-2xl gold-text mb-6">{s.time}</div>
              <p className="text-stone leading-relaxed text-sm">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
