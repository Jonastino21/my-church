import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/log.png";

const links = [
  { href: "#story", label: "Our Story" },
  { href: "#programs", label: "Services" },
  { href: "#sermons", label: "Sermons" },
  { href: "#pastor", label: "Pastor" },
  { href: "#ministries", label: "Ministries" },
  // { href: "#projects", label: "Projects" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-midnight-deep/85 backdrop-blur-xl border-b border-primary/10 py-3" : "py-6"
      }`}
    >
      <div className="container-prose flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 group">
          <img src={logo} alt="Royal Chapel" className="h-11 w-auto drop-shadow-[0_0_12px_hsl(var(--gold)/0.3)] transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <div className="font-display text-xl text-ivory tracking-wide">Royal Chapel International</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-primary/80">House of His Glory</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ivory/80 hover:text-primary transition-colors duration-300 relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="outlineGold" size="default">
            <a href="#contact">Contact</a>
          </Button>
          <Button asChild variant="royal" size="default">
            <a href="#donate">Give</a>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-ivory p-2"
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-midnight-deep/95 backdrop-blur-xl border-t border-primary/10 animate-fade-in">
          <div className="container-prose py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-ivory/85 hover:text-primary py-2 border-b border-primary/10"
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <Button asChild variant="outlineGold" className="flex-1"><a href="#contact" onClick={() => setOpen(false)}>Contact</a></Button>
              <Button asChild variant="royal" className="flex-1"><a href="#donate" onClick={() => setOpen(false)}>Give</a></Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
