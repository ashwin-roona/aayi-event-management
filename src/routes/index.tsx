import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { HeroScene } from "@/components/Scene3D";
import { FadeUp, Counter } from "@/components/FadeUp";
import { Sparkles, Flower2, Globe2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AAYI — Crafting Extraordinary Events" },
      { name: "description", content: "Premium event management and wedding planning. Where every moment becomes a masterpiece." },
      { property: "og:title", content: "AAYI — Crafting Extraordinary Events" },
      { property: "og:description", content: "Premium event management and wedding planning." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <HeroScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div>
            <FadeUp>
              <p className="text-sm uppercase tracking-[0.3em] text-primary mb-6">Premium Event & Wedding Planning</p>
            </FadeUp>
            <FadeUp delay={150}>
              <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] mb-6">
                Where Every Moment <br />Becomes a <span className="text-gradient italic">Masterpiece</span>
              </h1>
            </FadeUp>
            <FadeUp delay={300}>
              <p className="text-lg text-muted-foreground max-w-xl mb-8">
                A decade of designing weddings, celebrations, and corporate galas across 50+ destinations. Concept, design, and flawless execution — all under one roof.
              </p>
            </FadeUp>
            <FadeUp delay={450}>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="px-7 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 hover:glow-primary-strong transition-all inline-flex items-center gap-2">
                  Plan Your Event <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/gallery" className="px-7 py-3 rounded-full border border-primary text-foreground font-medium hover:bg-primary/10 transition-all">
                  Explore Gallery
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: 2000, s: "+", l: "Events Organized" },
            { n: 50, s: "+", l: "Destinations Covered" },
            { n: 10, s: "+", l: "Years of Excellence" },
          ].map((stat, i) => (
            <FadeUp key={stat.l} delay={i * 120}>
              <div className="glass-card rounded-2xl p-10 text-center hover-lift">
                <div className="font-serif text-6xl text-gradient mb-2"><Counter to={stat.n} suffix={stat.s} /></div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">{stat.l}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Featured services */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">What We Do</p>
            <h2 className="font-serif text-4xl md:text-5xl">Signature Services</h2>
          </div>
        </FadeUp>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, t: "Event Design", d: "Bespoke concepts that translate emotion into atmosphere — from intimate to grand." },
            { icon: Globe2, t: "Destination Management", d: "Logistics, venues, and guest experiences across 50+ destinations worldwide." },
            { icon: Flower2, t: "Floral Artistry", d: "Sculptural florals and botanical installations that become unforgettable backdrops." },
          ].map(({ icon: Icon, t, d }, i) => (
            <FadeUp key={t} delay={i * 120}>
              <div className="glass-card rounded-2xl p-8 hover-lift h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl mb-2">{t}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </Layout>
  );
}
