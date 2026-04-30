import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import bible from "@/assets/bible.jpg";

const tiers = [
  { label: "Tithe", desc: "Honour the Lord with the firstfruits of your increase." },
  { label: "Offering", desc: "A free-will gift sown into the work of the ministry." },
  { label: "Building Fund", desc: "Stones for the temple — we are building together." },
];

export const Donate = () => {
  return (
    <section id="donate" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={bible} alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-midnight-deep/90" />
        <div className="absolute inset-0 bg-gradient-radial-gold" />
      </div>
      <div className="container-prose relative">
        <div className="max-w-3xl mx-auto text-center reveal">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-primary/40 text-primary mb-8">
            <Heart size={22} />
          </div>
          <p className="eyebrow justify-center">Your Generosity</p>
          <h2 className="mt-6 text-4xl md:text-6xl text-ivory text-balance leading-tight">
            Every seed you sow <span className="italic gold-text">moves Heaven</span>.
          </h2>
          <p className="mt-8 text-stone text-lg leading-relaxed">
            Your giving fuels the Gospel, sustains the orphan, builds the temple and sends the missionary. Give cheerfully — God loves a willing heart, and we steward every gift with prayerful care.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {tiers.map((t, i) => (
            <div
              key={t.label}
              className="reveal text-center bg-midnight-deep/60 backdrop-blur border border-primary/20 p-8 hover:border-primary/60 transition-all"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <h3 className="font-display text-2xl gold-text mb-3">{t.label}</h3>
              <p className="text-sm text-stone">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center reveal">
          <Button variant="royal" size="xl">Give Securely Online</Button>
          <Button variant="outlineGold" size="xl">Bank Transfer Details</Button>
        </div>
        <p className="mt-6 text-center text-xs uppercase tracking-[0.25em] text-stone reveal">
          Encrypted · Tax-deductible · 100% to ministry
        </p>
      </div>
    </section>
  );
};
