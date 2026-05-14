import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FadeUp } from "@/components/FadeUp";
import { useState } from "react";
import { X } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — AAYI" },
      { name: "description", content: "Selected weddings, corporate galas, and destination events from our atelier." },
      { property: "og:title", content: "Gallery — AAYI" },
      { property: "og:description", content: "Selected events and weddings from our atelier." },
    ],
  }),
  component: Gallery,
});

type Cat = "Weddings" | "Corporate Events" | "Destination" | "Florals";
const photos: { src: string; cat: Cat; title: string }[] = [
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900", cat: "Weddings", title: "The Verona Wedding" },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900", cat: "Weddings", title: "Garden Vows" },
  { src: "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=900", cat: "Florals", title: "Wisteria Ceiling" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900", cat: "Destination", title: "Amalfi Sunset" },
  { src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900", cat: "Corporate Events", title: "Brand Gala NYC" },
  { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900", cat: "Weddings", title: "Crystal Reception" },
  { src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=900", cat: "Florals", title: "Rose Tablescape" },
  { src: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=900", cat: "Corporate Events", title: "Tech Summit" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900", cat: "Weddings", title: "Bridal Portrait" },
  { src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=900", cat: "Destination", title: "Bali Ceremony" },
  { src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=900", cat: "Florals", title: "Peony Cascade" },
  { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=900", cat: "Destination", title: "Santorini Affair" },
];

const filters = ["All", "Weddings", "Corporate Events", "Destination", "Florals"] as const;

function Gallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<typeof photos[number] | null>(null);
  const filtered = active === "All" ? photos : photos.filter((p) => p.cat === active);

  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <FadeUp>
          <p className="uppercase tracking-[0.3em] text-primary text-sm mb-4">Selected Work</p>
          <h1 className="font-serif text-5xl md:text-6xl">Our <span className="text-gradient italic">Masterpieces</span></h1>
          <div className="h-px w-24 bg-primary mx-auto mt-6" />
        </FadeUp>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm transition-all ${active === f ? "bg-primary text-primary-foreground glow-primary" : "border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <FadeUp key={p.src} delay={(i % 3) * 100}>
              <button
                onClick={() => setOpen(p)}
                className="relative group overflow-hidden rounded-2xl glass-card block w-full text-left hover-lift"
              >
                <img src={p.src} alt={p.title} loading="lazy" className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/80">{p.cat}</p>
                    <p className="font-serif text-2xl text-white">View Story →</p>
                  </div>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>

        <div className="text-center py-24">
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 hover:glow-primary-strong transition-all">
            Book a Consultation
          </Link>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-[60] bg-background/90 backdrop-blur-xl flex items-center justify-center p-6 animate-fade-in" onClick={() => setOpen(null)}>
          <button onClick={() => setOpen(null)} className="absolute top-6 right-6 p-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-4xl w-full glass-card rounded-3xl overflow-hidden glow-primary" onClick={(e) => e.stopPropagation()}>
            <img src={open.src} alt={open.title} className="w-full h-[60vh] object-cover" />
            <div className="p-6">
              <p className="text-xs uppercase tracking-widest text-primary">{open.cat}</p>
              <h3 className="font-serif text-3xl mt-1">{open.title}</h3>
              <p className="text-muted-foreground mt-2">A bespoke production designed and produced end-to-end by the AAYI atelier.</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
