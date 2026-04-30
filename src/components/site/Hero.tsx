import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import hero from "@/assets/hero-cathedral.jpg";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Cathedral interior bathed in golden light"
          className="w-full h-full object-cover scale-105 animate-fade-in-slow"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
        <div className="absolute inset-0 bg-midnight-deep/40" />
        <div className="absolute inset-0 bg-gradient-radial-gold" />
      </div>

      <div className="relative z-10 container-prose text-center pt-32 pb-24">
        <p className="eyebrow justify-center mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Welcome to Royal Chapel
        </p>

        <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-light text-ivory leading-[1.05] text-balance animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Where Heaven<br />
          Meets <span className="italic gold-text">His People</span>
        </h1>

        <blockquote className="mt-10 max-w-2xl mx-auto text-lg md:text-xl text-ivory/85 font-display italic leading-relaxed animate-fade-in" style={{ animationDelay: "0.6s" }}>
          “For where two or three gather in My name, there am I with them.”
          <footer className="mt-3 text-sm tracking-[0.25em] uppercase text-primary not-italic font-sans">— Matthew 18:20</footer>
        </blockquote>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <Button asChild variant="royal" size="xl">
            <a href="#programs">View Our Services</a>
          </Button>
          <Button asChild variant="outlineGold" size="xl">
            <a href="#donate">Support the Church</a>
          </Button>
        </div>
      </div>

      <a href="#story" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary/70 hover:text-primary transition-colors animate-float z-10" aria-label="Scroll">
        <ChevronDown size={28} />
      </a>
    </section>
  );
};
