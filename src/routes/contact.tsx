import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FadeUp } from "@/components/FadeUp";
import { useState } from "react";
import { Mail, Phone, MapPin, Check, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Start Your Journey | AAYI" },
      { name: "description", content: "Tell us about your event. We respond within 24 hours." },
      { property: "og:title", content: "Contact — AAYI" },
      { property: "og:description", content: "Let's create something unforgettable together." },
    ],
  }),
  component: Contact,
});

const faqs = [
  { q: "How far in advance should we book?", a: "For weddings, 9–12 months is ideal. Corporate events typically 3–6 months." },
  { q: "Do you travel internationally?", a: "Yes — we've produced events in 50+ destinations across five continents." },
  { q: "What's your typical investment range?", a: "Our full-service productions start at $50k. Custom packages available." },
  { q: "Can you work with our existing vendors?", a: "Absolutely. We collaborate with your preferred partners or recommend our trusted network." },
];

function Contact() {
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <FadeUp>
          <p className="uppercase tracking-[0.3em] text-primary text-sm mb-4">Get in Touch</p>
          <h1 className="font-serif text-5xl md:text-6xl">Start Your <span className="text-gradient italic">Journey</span></h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Let's create something unforgettable together.</p>
        </FadeUp>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-5 gap-6">
        <FadeUp className="lg:col-span-3">
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); }}
            className="glass-card rounded-3xl p-8 md:p-10 space-y-5 glow-primary"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name"><input required className="field" placeholder="Jane Doe" /></Field>
              <Field label="Email"><input required type="email" className="field" placeholder="jane@example.com" /></Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Phone"><input className="field" placeholder="+1 555 ..." /></Field>
              <Field label="Event Type">
                <select className="field">
                  <option>Wedding</option><option>Corporate</option><option>Destination</option><option>Private Celebration</option>
                </select>
              </Field>
            </div>
            <Field label="Tell us about your vision">
              <textarea rows={5} className="field resize-none" placeholder="Share dates, guest count, location ideas..." />
            </Field>
            <button type="submit" className="w-full py-3 rounded-full bg-primary text-primary-foreground font-medium hover:glow-primary-strong hover:scale-[1.01] transition-all">
              Send Inquiry
            </button>
            {sent && (
              <div className="flex items-center justify-center gap-2 text-primary animate-fade-in">
                <Check className="w-5 h-5" /> We've received your note — talk soon.
              </div>
            )}
          </form>
        </FadeUp>

        <FadeUp delay={150} className="lg:col-span-2 space-y-4">
          {[
            { icon: Mail, label: "Email", v: "hello@AAYI.co" },
            { icon: Phone, label: "Phone", v: "+1 (555) 010-2025" },
            { icon: MapPin, label: "Studios", v: "New York · Paris · Bali" },
          ].map(({ icon: Icon, label, v }) => (
            <div key={label} className="glass-card rounded-2xl p-5 flex items-center gap-4 hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center"><Icon className="w-5 h-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
                <div className="font-medium">{v}</div>
              </div>
            </div>
          ))}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden h-56">
            <div className="absolute inset-0 grid-bg opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {[0, 1, 2].map((r) => (
                  <span key={r} className="absolute inset-0 rounded-full border border-primary animate-ping" style={{ animationDelay: `${r * 0.6}s`, width: 80, height: 80, left: -40, top: -40 }} />
                ))}
                <div className="w-4 h-4 rounded-full bg-primary glow-primary-strong" />
              </div>
            </div>
            <div className="absolute bottom-4 left-6 text-xs uppercase tracking-widest text-muted-foreground">Global presence</div>
          </div>
        </FadeUp>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <FadeUp>
          <h2 className="font-serif text-4xl text-center mb-10">Frequently Asked</h2>
        </FadeUp>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <FadeUp key={f.q} delay={i * 80}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full glass-card rounded-2xl p-5 text-left hover:border-primary transition-colors">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium">{f.q}</span>
                  <ChevronDown className={`w-5 h-5 text-primary transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </div>
                <div className={`grid transition-all duration-300 ${openFaq === i ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden text-muted-foreground text-sm">{f.a}</div>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </section>

      <style>{`
        .field { width: 100%; padding: 0.75rem 1rem; border-radius: 0.75rem; background: var(--input); border: 1px solid var(--border); color: var(--foreground); font-size: 0.875rem; transition: border-color 0.2s; }
        .field:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 20%, transparent); }
      `}</style>
    </Layout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}
