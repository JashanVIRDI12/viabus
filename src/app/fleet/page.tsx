"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const fleet = [
  {
    name: "Ultra Sleeper",
    type: "Flagship · Double Decker",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600",
    features: ["180° Flatbed Seats", "Personal Power & USB", "Starlink WiFi", "Advanced Safety Suite"],
    description: "Private pods, ambient lighting, zero noise engineering. The pinnacle of overnight travel.",
    badge: "Premium",
    badgeColor: "bg-primary/10 text-primary"
  },
  {
    name: "Premier Coach",
    type: "Premium · Intercity",
    image: "https://images.unsplash.com/photo-1506501139174-099022df5260?auto=format&fit=crop&q=80&w=1600",
    features: ["Wide Leather Seating", "On-seat Connectivity", "Complimentary Refreshments", "Fast WiFi"],
    description: "Extra-wide seats, panoramic windows, outstanding suspension. The gold standard of daytime travel.",
    badge: "Comfort",
    badgeColor: "bg-amber-50 text-amber-600"
  },
  {
    name: "Express Line",
    type: "Standard · Intercity",
    image: "https://images.unsplash.com/photo-1617581629397-a72507c3de9e?auto=format&fit=crop&q=80&w=1600",
    features: ["Ergonomic Recliners", "Device Charging", "Reading Lights", "GPS Tracked"],
    description: "Quick, dependable, efficient. Gets you between cities with zero compromises on comfort.",
    badge: "Express",
    badgeColor: "bg-emerald-50 text-emerald-600"
  }
];

export default function FleetPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".fleet-hero-elem",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
      );

      const sections = gsap.utils.toArray(".fleet-item");
      sections.forEach((elem: any, i: number) => {
        gsap.fromTo(elem,
          { opacity: 0, y: 50, scale: 0.98 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out",
            scrollTrigger: { trigger: elem, start: "top 88%" }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-background flex flex-col font-sans">
      <Navigation />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FF] to-background pt-28 pb-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 right-0 w-[500px] h-[500px] bg-primary/[0.06] rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="fleet-hero-elem font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Our Vehicles</p>
          <h1 className="fleet-hero-elem font-display text-[40px] md:text-[56px] font-bold text-foreground tracking-tight leading-[1.1] mb-4">
            The <span className="text-primary">Fleet</span>
          </h1>
          <p className="fleet-hero-elem text-muted-foreground text-[16px] max-w-lg leading-relaxed">
            Modern vehicles built for comfort, safety, and reliability on every route.
          </p>
        </div>
      </section>

      {/* Fleet List */}
      <section className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="space-y-16">
          {fleet.map((bus, i) => (
            <div key={bus.name}
              className={cn("fleet-item flex flex-col md:flex-row gap-10 items-center", i % 2 !== 0 && "md:flex-row-reverse")}
            >
              {/* Image */}
              <div className="md:w-1/2 group">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-secondary relative border border-border shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={bus.image} alt={bus.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className={cn("text-[11px] font-bold px-3 py-1 rounded-full", bus.badgeColor)}>
                      {bus.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="md:w-1/2 flex flex-col justify-center">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary mb-3">
                  {bus.type}
                </p>
                <h2 className="font-display text-[28px] md:text-[36px] font-bold text-foreground tracking-tight mb-4">
                  {bus.name}
                </h2>
                <p className="text-[15px] text-muted-foreground leading-relaxed mb-8">
                  {bus.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {bus.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5 text-[13px] text-foreground">
                      <div className="w-5 h-5 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto w-full px-6 pb-16">
        <div className="bg-gradient-to-br from-primary via-blue-600 to-cyan-600 rounded-3xl py-16 text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          </div>
          <div className="relative z-10">
            <h2 className="font-display text-[28px] md:text-[36px] font-bold text-white tracking-tight mb-3">
              Ready to ride?
            </h2>
            <p className="text-white/70 text-[14px] mb-8">Choose your preferred vehicle when booking.</p>
            <Link href="/" className="inline-flex items-center gap-2 bg-white text-primary text-[14px] font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition-all shadow-lg active:scale-95 group">
              Book a Ticket <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
