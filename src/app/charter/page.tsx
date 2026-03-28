"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { Bus, Users, MapPin, Calendar, Clock, Phone, Mail, ArrowRight, CheckCircle2, Shield, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CharterPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".charter-hero-elem",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(".charter-card",
        { opacity: 0, y: 28, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.07, ease: "power2.out", delay: 0.35 }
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
          <div className="absolute -top-32 right-1/4 w-[600px] h-[600px] bg-primary/[0.06] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-400/[0.04] rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <p className="charter-hero-elem font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Private Hire</p>
          <h1 className="charter-hero-elem font-display text-[40px] md:text-[56px] font-bold text-foreground tracking-tight leading-[1.1] mb-5">
            Request a <span className="text-primary">Charter</span>
          </h1>
          <p className="charter-hero-elem text-muted-foreground text-[16px] md:text-[18px] max-w-2xl mx-auto leading-relaxed">
            Need a bus for your team, event, or group trip? We&apos;ll customize the perfect transport solution for you.
          </p>
        </div>
      </section>

      {/* Why Charter Cards */}
      <section className="max-w-7xl mx-auto w-full px-6 -mt-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: Bus, title: "Premium Fleet", desc: "Choose from our range of modern, verified coaches — from express to ultra sleeper.", color: "bg-primary/10 text-primary" },
            { icon: Users, title: "Any Group Size", desc: "From 10 to 200+ passengers. We scale to match your exact requirements.", color: "bg-emerald-50 text-emerald-600" },
            { icon: Shield, title: "Fully Managed", desc: "Dedicated coordinator, experienced drivers, and 24/7 support for your trip.", color: "bg-amber-50 text-amber-600" },
          ].map((item) => (
            <div key={item.title}
              className="charter-card group border border-border rounded-2xl p-6 bg-white hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform", item.color)}>
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-[17px] text-foreground mb-1.5">{item.title}</h3>
              <p className="text-muted-foreground text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Info */}
      <section className="flex-1 max-w-7xl mx-auto w-full px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Form — wider */}
          <div className="lg:col-span-3 bg-white border border-border rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-[22px] font-bold text-foreground">Charter Request Form</h2>
                <p className="text-muted-foreground text-[13px]">We&apos;ll respond within 2 hours.</p>
              </div>
            </div>

            {submitted ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-display font-bold text-[22px] text-foreground mb-2">Request Submitted!</h3>
                <p className="text-muted-foreground text-[14px] max-w-sm mx-auto">Our team will review your requirements and reach out with a custom quote within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Full Name *</label>
                    <input type="text" required placeholder="John Doe"
                      className="w-full h-12 px-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Email *</label>
                    <input type="email" required placeholder="john@company.com"
                      className="w-full h-12 px-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                </div>

                {/* Phone + Passengers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input type="tel" required placeholder="+1 (555) 000-0000"
                        className="w-full h-12 pl-10 pr-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Passengers *</label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input type="number" required min="1" placeholder="e.g. 40"
                        className="w-full h-12 pl-10 pr-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Pickup + Dropoff */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Pickup Location *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input type="text" required placeholder="City or address"
                        className="w-full h-12 pl-10 pr-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Drop-off Location *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input type="text" required placeholder="City or address"
                        className="w-full h-12 pl-10 pr-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Date + Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Travel Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input type="date" required
                        className="w-full h-12 pl-10 pr-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Preferred Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input type="time"
                        className="w-full h-12 pl-10 pr-4 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Trip Type */}
                <div>
                  <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Trip Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["One Way", "Round Trip", "Multi-Day"].map((type) => (
                      <label key={type} className="cursor-pointer">
                        <input type="radio" name="tripType" value={type} className="peer hidden" defaultChecked={type === "One Way"} />
                        <div className="h-11 flex items-center justify-center rounded-xl border border-border text-[13px] font-semibold text-muted-foreground peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-all hover:border-primary/30">
                          {type}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Special Requirements */}
                <div>
                  <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Special Requirements</label>
                  <textarea rows={3} placeholder="WiFi needed, accessibility requirements, luggage space, etc."
                    className="w-full px-4 py-3 border border-border rounded-xl bg-secondary/40 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                  />
                </div>

                <button type="submit"
                  className="w-full h-13 bg-primary text-white rounded-xl font-bold text-[15px] hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm shimmer-btn"
                >
                  Submit Charter Request <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Info Sidebar */}
          <div className="lg:col-span-2 space-y-5">
            {/* Quote card */}
            <div className="bg-gradient-to-br from-primary via-blue-600 to-cyan-600 rounded-2xl p-7 text-white relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <h3 className="font-display font-bold text-[20px] mb-2">Get a Custom Quote</h3>
                <p className="text-white/70 text-[13px] leading-relaxed mb-5">
                  Every charter is unique. Tell us your needs and we&apos;ll craft the perfect package — competitive pricing guaranteed.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-white/60" />
                    <span className="font-mono text-[13px]">charter@viabus.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-white/60" />
                    <span className="font-mono text-[13px]">+1 (800) 555-VBUS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Use cases */}
            <div className="bg-white border border-border rounded-2xl p-7">
              <h3 className="font-display font-bold text-[17px] text-foreground mb-4">Popular Charter Uses</h3>
              <div className="space-y-3">
                {[
                  "Corporate team outings & retreats",
                  "Wedding guest transportation",
                  "School & university trips",
                  "Concert & festival shuttles",
                  "Airport group transfers",
                  "Sports team travel",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-[13px]">
                    <div className="w-5 h-5 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-[#F6F8FF] border border-border rounded-2xl p-7">
              <h3 className="font-display font-bold text-[17px] text-foreground mb-3">Our Promise</h3>
              <div className="space-y-3 text-[13px] text-muted-foreground leading-relaxed">
                <p>✓ Response within <span className="font-semibold text-foreground">2 hours</span></p>
                <p>✓ Free cancellation up to <span className="font-semibold text-foreground">72 hours</span> before</p>
                <p>✓ All-inclusive pricing — <span className="font-semibold text-foreground">no hidden fees</span></p>
                <p>✓ Dedicated trip <span className="font-semibold text-foreground">coordinator assigned</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
