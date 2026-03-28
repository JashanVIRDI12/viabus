"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, Globe, Shield, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const timeline = [
  { year: "2021", title: "Founded", desc: "ViaBus launched with 10 routes across the Northeast corridor." },
  { year: "2022", title: "National Expansion", desc: "Grew to 150+ routes spanning 20 states with verified operators." },
  { year: "2023", title: "Premium Launch", desc: "Introduced Ultra Sleeper and Premier Coach fleet categories." },
  { year: "2024", title: "2 Million Riders", desc: "Crossed the 2-million passenger milestone with a 4.8-star rating." },
  { year: "2025", title: "Smart Platform", desc: "Launched live tracking, dynamic pricing, and instant e-tickets." },
];

const values = [
  { icon: Users, title: "Rider First", desc: "Every decision starts with 'how does this improve the journey?'" },
  { icon: Globe, title: "Universal Access", desc: "Affordable, reliable intercity travel for everyone, everywhere." },
  { icon: Shield, title: "Safety Obsessed", desc: "Every operator is verified, every vehicle is inspected." },
  { icon: Award, title: "Quality Assured", desc: "Continuous monitoring of service quality and rider satisfaction." },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-hero-elem",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
      );

      gsap.fromTo(".stat-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: ".stats-row", start: "top 90%" }
        }
      );

      gsap.fromTo(".value-card",
        { opacity: 0, y: 36, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: "power2.out",
          scrollTrigger: { trigger: ".values-grid", start: "top 90%" }
        }
      );

      gsap.fromTo(".timeline-item",
        { opacity: 0, x: -24 },
        {
          opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: ".timeline-section", start: "top 88%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-background flex flex-col font-sans">
      <Navigation />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FF] to-background pt-28 pb-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/3 w-[600px] h-[600px] bg-primary/[0.06] rounded-full blur-[140px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <p className="about-hero-elem font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">About Us</p>
          <h1 className="about-hero-elem font-display text-[40px] md:text-[56px] font-bold text-foreground tracking-tight leading-[1.1] mb-5">
            Redefining <span className="text-primary">Intercity</span> Travel
          </h1>
          <p className="about-hero-elem text-muted-foreground text-[16px] md:text-[18px] max-w-2xl mx-auto leading-relaxed">
            We are building the future of bus travel — modern fleets, seamless digital experiences, and an unwavering commitment to safety and comfort.
          </p>
        </div>
      </section>

      {/* Stats Row */}
      <section className="max-w-7xl mx-auto w-full px-6 -mt-8 mb-20">
        <div className="stats-row grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { value: "2M+", label: "Passengers Served" },
            { value: "500+", label: "Active Routes" },
            { value: "4.8", label: "Average Rating" },
            { value: "150+", label: "Cities Connected" },
          ].map((stat) => (
            <div key={stat.label} className="stat-item bg-white border border-border rounded-2xl p-6 text-center hover:shadow-lg hover:border-primary/20 transition-all duration-300">
              <p className="font-mono font-extrabold text-[32px] text-foreground leading-none mb-1">{stat.value}</p>
              <p className="text-muted-foreground text-[13px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto w-full px-6 pb-20">
        <div className="text-center mb-12">
          <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Our Values</p>
          <h2 className="font-display text-[32px] md:text-[40px] font-bold text-foreground tracking-tight">
            What Drives Us
          </h2>
        </div>
        <div className="values-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title}
              className="value-card group p-6 rounded-2xl border border-border bg-white hover:shadow-xl hover:border-primary/30 transition-all duration-300 text-center hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                <v.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-[17px] text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-[13px] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section bg-[#F6F8FF] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="font-display text-[32px] md:text-[40px] font-bold text-foreground tracking-tight">
              Milestones
            </h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-0">
            {timeline.map((item, i) => (
              <div key={item.year} className="timeline-item flex gap-6 relative">
                {/* Line */}
                <div className="flex flex-col items-center shrink-0">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-[12px] z-10 border",
                    i === timeline.length - 1
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-foreground border-border"
                  )}>
                    {item.year.slice(2)}
                  </div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
                </div>
                {/* Content */}
                <div className="pb-8">
                  <p className="font-mono text-[11px] text-primary font-bold mb-1">{item.year}</p>
                  <h3 className="font-display font-bold text-[17px] text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-[13px] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto w-full px-6 py-16">
        <div className="bg-gradient-to-br from-primary via-blue-600 to-cyan-600 rounded-3xl py-16 text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="font-display text-[28px] md:text-[36px] font-bold text-white tracking-tight mb-3">
              Join 2 million happy travelers
            </h2>
            <p className="text-white/70 text-[14px] mb-8">Book your next journey with ViaBus today.</p>
            <Link href="/" className="inline-flex items-center gap-2 bg-white text-primary text-[14px] font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition-all shadow-lg active:scale-95 group">
              Search Routes <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
