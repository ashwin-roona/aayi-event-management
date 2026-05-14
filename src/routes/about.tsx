import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { AmbientScene } from "@/components/Scene3D";
import { FadeUp } from "@/components/FadeUp";
import { Heart, Sparkles, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — AAYI" },
      { name: "description", content: "A decade of crafting unforgettable weddings and events. Meet the team behind AAYI." },
      { property: "og:title", content: "Our Story — AAYI" },
      { property: "og:description", content: "A decade of crafting unforgettable weddings and events." },
    ],
  }),
  component: About,
});

const team = [
  { name: "Aria Vance", role: "Creative Director", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop" },
  { name: "Julian Reyes", role: "Lead Planner", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
  { name: "Mira Okafor", role: "Floral Artist", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
  { name: "Theo Laurent", role: "Logistics Lead", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop" },
  { name: "Sana Iyer", role: "Brand Stylist", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop" },
  { name: "Noah Kim", role: "Production Manager", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
];

function About() {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <FadeUp>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-primary" />
            <p className="uppercase tracking-[0.3em] text-primary text-sm">Our Story</p>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl max-w-3xl">A decade of <span className="text-gradient italic">crafted</span> moments.</h1>
        </FadeUp>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12 items-center">
        <FadeUp>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>AAYI was born from a simple obsession: that weddings and celebrations deserve more than logistics — they deserve choreography. Each event is treated as a singular work of art, designed around the people at its heart.</p>
            <p>For over ten years we've staged ceremonies on Tuscan hillsides, sky-lit ballrooms in Tokyo, and beachfront soirées across the Mediterranean. Every project blends classical romance with modern restraint.</p>
            <p>Our promise is simple: clarity in the planning, magic in the moment, memory that lasts a lifetime.</p>
          </div>
        </FadeUp>
        <FadeUp delay={150}>
          <div className="aspect-square rounded-3xl glass-card overflow-hidden">
            <AmbientScene />
          </div>
        </FadeUp>
      </section>

      {/* Philosophy */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeUp>
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-12">Our Philosophy</h2>
        </FadeUp>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, t: "Personalized Design", d: "No two stories are alike. We build worlds, not templates." },
            { icon: ShieldCheck, t: "Flawless Execution", d: "Hundreds of details, invisibly orchestrated, perfectly timed." },
            { icon: Heart, t: "Emotional Connection", d: "Designs that move guests — and outlast the day." },
          ].map(({ icon: Icon, t, d }, i) => (
            <FadeUp key={t} delay={i * 120}>
              <div className="glass-card rounded-2xl p-8 hover-lift h-full">
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-2xl mb-2">{t}</h3>
                <p className="text-muted-foreground text-sm">{d}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <FadeUp>
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-12">The Atelier</h2>
        </FadeUp>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <FadeUp key={m.name} delay={i * 80}>
              <div className="glass-card rounded-2xl p-6 text-center hover-lift">
                <img src={m.img} alt={m.name} loading="lazy" className="w-28 h-28 rounded-full mx-auto object-cover ring-2 ring-primary/40" />
                <h3 className="font-serif text-xl mt-4">{m.name}</h3>
                <p className="text-sm text-primary uppercase tracking-widest mt-1">{m.role}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </Layout>
  );
}
