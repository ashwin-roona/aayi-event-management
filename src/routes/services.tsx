import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FadeUp } from "@/components/FadeUp";
import { Sparkles, MapPin, Flower2, Building2, Users, ClipboardList, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AAYI" },
      { name: "description", content: "From floral artistry to full destination coordination — explore our suite of premium event services." },
      { property: "og:title", content: "Services — AAYI" },
      { property: "og:description", content: "Premium event services: design, florals, destinations, coordination." },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Sparkles, t: "Event Design & Decor", d: "Concept-led design that transforms venues into immersive worlds." },
  { icon: MapPin, t: "Destination Event Planning", d: "End-to-end production for weddings and brand activations abroad." },
  { icon: Flower2, t: "Floral Artistry", d: "Sculptural arrangements, ceiling installations, and botanical sets." },
  { icon: Building2, t: "Venue Selection & Styling", d: "Curated venues and styling that honor your story and guest list." },
  { icon: Users, t: "Guest Management", d: "RSVPs, transfers, accommodation — every guest treated as VIP." },
  { icon: ClipboardList, t: "Complete Coordination", d: "On-the-day orchestration so you experience every moment, fully." },
];

function Services() {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <FadeUp>
          <p className="uppercase tracking-[0.3em] text-primary text-sm mb-4">Our Craft</p>
          <h1 className="font-serif text-5xl md:text-6xl">
            <span className="text-gradient">Services</span> We Offer
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">A full atelier of capabilities — choose the chapters you need, or commission the entire story.</p>
        </FadeUp>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, t, d }, i) => (
            <FadeUp key={t} delay={(i % 3) * 120}>
              <div className="glass-card rounded-2xl p-8 hover-lift h-full group">
                <div className="w-14 h-14 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-5 group-hover:glow-primary transition-all">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl mb-2">{t}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{d}</p>
                <Link to="/contact" className="inline-flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <FadeUp>
          <div className="glass-card rounded-3xl p-12 glow-primary">
            <h2 className="font-serif text-4xl mb-3">Custom Package Inquiry</h2>
            <p className="text-muted-foreground mb-6">Tell us about your vision — we'll respond within 24 hours.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 hover:glow-primary-strong transition-all">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </section>
    </Layout>
  );
}
