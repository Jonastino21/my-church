import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message received 🙏", description: "Grace and peace — we'll be in touch soon." });
    setForm({ name: "", email: "", message: "" });
  };

  const info = [
    { icon: MapPin, label: "Visit Us", value: "TANJOMBATO OSTIE " },
    { icon: Phone, label: "Call", value: "+1 (555) 240-7700" },
    { icon: Mail, label: "Email", value: "hello@royalchapel.church" },
    { icon: Clock, label: "Office Hours", value: "Tue – Fri · 10:00 AM – 6:00 PM" },
  ];

  const socials = [
    { icon: Instagram, href: "https://www.instagram.com/elishaowusu/", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/prophetuc", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <section id="contact" className="relative py-32 bg-gradient-royal">
      <div className="container-prose">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="reveal">
            <p className="eyebrow">Reach Out</p>
            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl text-ivory leading-tight text-balance">
              We'd love to <span className="italic gold-text">hear from you</span>.
            </h2>
            <p className="mt-6 text-stone text-lg leading-relaxed">
              Whether you're seeking prayer, planning a visit or simply curious, every message is read and answered with care.
            </p>

            <div className="mt-12 space-y-6">
              {info.map((item) => (
                <div key={item.label} className="flex gap-5 items-start">
                  <div className="w-11 h-11 border border-primary/40 flex items-center justify-center text-primary shrink-0">
                    <item.icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-primary mb-1">{item.label}</div>
                    <div className="text-ivory">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
               <a 
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 border border-primary/30 flex items-center justify-center text-ivory/80 hover:bg-gradient-gold hover:text-primary-foreground hover:border-transparent transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="reveal bg-midnight-deep border border-primary/20 p-8 md:p-10 shadow-deep"
          >
            <h3 className="font-display text-2xl text-ivory mb-8">Send a message</h3>
            <div className="space-y-5">
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-stone mb-2 block">Your Name</label>
                <Input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-royal/40 border-primary/20 h-12 text-ivory focus-visible:ring-primary focus-visible:border-primary"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-stone mb-2 block">Email</label>
                <Input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-royal/40 border-primary/20 h-12 text-ivory focus-visible:ring-primary focus-visible:border-primary"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-stone mb-2 block">Message</label>
                <Textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="bg-royal/40 border-primary/20 text-ivory focus-visible:ring-primary focus-visible:border-primary resize-none"
                />
              </div>
              <Button type="submit" variant="royal" size="lg" className="w-full">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};