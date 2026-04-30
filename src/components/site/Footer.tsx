import { Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="relative bg-midnight-deep border-t border-primary/15 pt-20 pb-10">
      <div className="container-prose">
        <div className="grid md:grid-cols-12 gap-10 pb-16 border-b border-primary/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-12 w-auto" />
              <div>
                <div className="font-display text-2xl text-ivory">Royal Chapel</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-primary/80">House of His Glory</div>
              </div>
            </div>
            <p className="mt-6 text-stone leading-relaxed max-w-md text-sm">
              A house of prayer for all nations. Where the broken find healing, the lost find home, and the King is forever exalted.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="w-9 h-9 border border-primary/30 flex items-center justify-center text-ivory/70 hover:text-primary hover:border-primary transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-primary mb-5">Service Times</h4>
            <ul className="space-y-3 text-sm text-stone">
              <li><span className="text-ivory">Sunday</span> · 9 & 11 AM</li>
              <li><span className="text-ivory">Wednesday</span> · 7 PM</li>
              <li><span className="text-ivory">Friday</span> · 8 PM</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-primary mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              {["Story", "Sermons", "Ministries", "Donate"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="text-stone hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-primary mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-stone">
              <li>12 Cathedral Ave</li>
              <li>+1 (555) 240-7700</li>
              <li className="break-all">hello@royalchapel.church</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone">
          <p>© {new Date().getFullYear()} Royal Chapel. All rights reserved.</p>
          <p className="font-display italic text-primary/80">Soli Deo Gloria — To God alone be the glory.</p>
        </div>
      </div>
    </footer>
  );
};
