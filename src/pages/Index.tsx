import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Story } from "@/components/site/Story";
import { Programs } from "@/components/site/Programs";
import { Sermons } from "@/components/site/Sermons";
import { Pastor } from "@/components/site/Pastor";
import { Ministries } from "@/components/site/Ministries";
import { Donate } from "@/components/site/Donate";
import { Projects } from "@/components/site/Projects";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/hooks/useReveal";
import { useEffect } from "react";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Royal Chapel — A Living House of Worship";
    const setMeta = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    setMeta("description", "Royal Chapel is a vibrant Christian community of faith, worship and mission. Join our Sunday, Wednesday and Friday services, watch sermons and partner with our kingdom projects.");
    setMeta("keywords", "Royal Chapel, church, christian community, worship, sermons, ministry, donate, faith");

    const setOg = (prop: string, content: string) => {
      let tag = document.querySelector(`meta[property="${prop}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", prop);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    setOg("og:title", "Royal Chapel — A Living House of Worship");
    setOg("og:description", "Where Heaven meets His people. Join our worship services and ministries.");
    setOg("og:type", "website");

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");

    const ldId = "ld-church";
    if (!document.getElementById(ldId)) {
      const ld = document.createElement("script");
      ld.id = ldId;
      ld.type = "application/ld+json";
      ld.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Church",
        name: "Royal Chapel",
        description: "A vibrant Christian community of faith and worship.",
        address: { "@type": "PostalAddress", streetAddress: "12 Cathedral Avenue", addressLocality: "Kingdom District" },
        telephone: "+1-555-240-7700",
        email: "hello@royalchapel.church",
      });
      document.head.appendChild(ld);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <Hero />
      <Story />
      <Programs />
      <Sermons />
      <Pastor />
      <Ministries />
      <Donate />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
