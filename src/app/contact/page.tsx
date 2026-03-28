"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Phone, Mail, MapPin, ArrowRight, Send } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-hero-elem",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(".contact-card",
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "power2.out", delay: 0.3 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-background flex flex-col font-sans">
      <Navigation />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FF] to-background pt-28 pb-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-primary/[0.06] rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <p className="contact-hero-elem font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="contact-hero-elem font-display text-[40px] md:text-[56px] font-bold text-foreground tracking-tight leading-[1.1] mb-4">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="contact-hero-elem text-muted-foreground text-[16px] max-w-lg mx-auto leading-relaxed">
            We&apos;re here to help, 24/7. Reach out for booking issues, partnerships, or just to say hello.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto w-full px-6 -mt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {[
            { icon: Phone, title: "Call Us", detail: "+1 (800) 555-VBUS", subtitle: "Mon-Sun · 24/7", color: "bg-primary/10 text-primary" },
            { icon: Mail, title: "Email Us", detail: "support@viabus.com", subtitle: "Response within 2 hours", color: "bg-emerald-50 text-emerald-600" },
            { icon: MapPin, title: "Visit Us", detail: "123 Transit Ave, NYC", subtitle: "10001, New York", color: "bg-amber-50 text-amber-600" },
          ].map((item) => (
            <div key={item.title}
              className="contact-card group border border-border rounded-2xl p-6 bg-white hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 text-center"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform", item.color)}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-[18px] text-foreground mb-1">{item.title}</h3>
              <p className="font-mono text-primary font-semibold text-[14px] mb-0.5">{item.detail}</p>
              <p className="text-[12px] text-muted-foreground">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form + Business Info */}
      <section className="flex-1 max-w-7xl mx-auto w-full px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white border border-border rounded-2xl p-8 shadow-sm">
            <h2 className="font-display text-[24px] font-bold text-foreground mb-1">Send a Message</h2>
            <p className="text-muted-foreground text-[14px] mb-8">Fill out the form and we&apos;ll get back to you shortly.</p>

            {submitted ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="font-display font-bold text-[20px] text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground text-[14px]">We&apos;ll get back to you within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Name</label>
                    <input type="text" required placeholder="John Doe"
                      className="w-full h-12 px-4 border border-border rounded-xl bg-secondary/50 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Email</label>
                    <input type="email" required placeholder="john@example.com"
                      className="w-full h-12 px-4 border border-border rounded-xl bg-secondary/50 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Subject</label>
                  <input type="text" required placeholder="Booking inquiry"
                    className="w-full h-12 px-4 border border-border rounded-xl bg-secondary/50 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-foreground uppercase tracking-wide mb-1.5 block">Message</label>
                  <textarea required rows={5} placeholder="Tell us how we can help..."
                    className="w-full px-4 py-3 border border-border rounded-xl bg-secondary/50 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                  />
                </div>
                <button type="submit"
                  className="w-full h-12 bg-primary text-white rounded-xl font-bold text-[14px] hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm"
                >
                  Send Message <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Business Info */}
          <div className="space-y-6">
            <div className="bg-white border border-border rounded-2xl p-8 shadow-sm">
              <h3 className="font-display font-bold text-[20px] text-foreground mb-2">Support Inquiries</h3>
              <p className="text-muted-foreground text-[14px] mb-6">For booking issues, cancellations, and general help.</p>
              <div className="space-y-2">
                <p className="font-mono font-bold text-primary text-[15px]">support@viabus.com</p>
                <p className="font-mono font-bold text-primary text-[15px]">1-800-VIABUS-HELP</p>
              </div>
            </div>

            <div className="bg-white border border-border rounded-2xl p-8 shadow-sm">
              <h3 className="font-display font-bold text-[20px] text-foreground mb-2">Business & Press</h3>
              <p className="text-muted-foreground text-[14px] mb-6">For corporate partnerships or press inquiries.</p>
              <div className="space-y-2">
                <p className="font-mono font-bold text-primary text-[15px]">press@viabus.com</p>
                <p className="font-mono font-bold text-primary text-[15px]">partnerships@viabus.com</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary via-blue-600 to-cyan-600 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <h3 className="font-display font-bold text-[20px] mb-2">Need urgent help?</h3>
                <p className="text-white/70 text-[14px] mb-5">Our support team is available 24/7 for time-sensitive booking issues.</p>
                <p className="font-mono font-extrabold text-[22px]">+1 (800) 555-VBUS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
