"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const faqs = [
  {
    category: "Booking",
    items: [
      { q: "How do I book a bus ticket?", a: "Enter your pickup city, drop-off city, travel date, and number of passengers on our homepage. Click 'Search' to see available options, select your bus, and complete payment." },
      { q: "Can I modify my booking?", a: "Yes, you can modify your booking up to 4 hours before departure. Changes are subject to availability and any fare difference." },
      { q: "What is the cancellation policy?", a: "Free cancellation up to 24 hours before departure for a full refund. 24-4 hours gets 50% refund. No refunds under 4 hours." },
    ],
  },
  {
    category: "Payment",
    items: [
      { q: "What payment methods are accepted?", a: "We accept Visa, Mastercard, American Express, and debit cards. Apple Pay and Google Pay are also available. All payments use 256-bit SSL encryption." },
      { q: "When will I receive my refund?", a: "Refunds are processed within 5-7 business days. The amount is credited back to your original payment method." },
    ],
  },
  {
    category: "Travel",
    items: [
      { q: "What amenities are on the bus?", a: "Amenities vary by type. Premium buses include WiFi, power outlets, blankets, and snacks. Standard buses include charging ports." },
      { q: "How early should I arrive?", a: "At least 15 minutes before departure. The bus waits up to 5 minutes after the scheduled time." },
      { q: "Is there live tracking?", a: "Yes, most buses offer live GPS tracking. Track your bus in real-time from the booking confirmation page." },
    ],
  },
];

export default function HelpPage() {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const toggleItem = (key: string) => setOpenItem((prev) => (prev === key ? null : key));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".help-hero-elem",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
      );

      gsap.fromTo(".help-sidebar",
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out", delay: 0.3 }
      );

      const sections = gsap.utils.toArray(".faq-section");
      sections.forEach((elem: any) => {
        gsap.fromTo(elem,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.5, ease: "power2.out",
            scrollTrigger: { trigger: elem, start: "top 90%" }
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
          <div className="absolute -top-32 left-1/3 w-[500px] h-[500px] bg-primary/[0.06] rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="help-hero-elem font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">Support</p>
          <h1 className="help-hero-elem font-display text-[40px] md:text-[56px] font-bold text-foreground tracking-tight leading-[1.1] mb-4">
            Help <span className="text-primary">Center</span>
          </h1>
          <p className="help-hero-elem text-muted-foreground text-[16px] max-w-lg leading-relaxed">
            Everything you need to know about booking, traveling, and managing your trips.
          </p>
        </div>
      </section>

      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Contact sidebar */}
          <div className="help-sidebar lg:w-[300px] shrink-0 space-y-3">
            {[
              { icon: Phone, title: "Call Us", detail: "+1 (800) 555-VBUS", color: "bg-primary/10 text-primary" },
              { icon: Mail, title: "Email", detail: "support@viabus.com", color: "bg-emerald-50 text-emerald-600" },
              { icon: MessageCircle, title: "Live Chat", detail: "Available 24/7", color: "bg-amber-50 text-amber-600" },
            ].map((item) => (
              <div key={item.title}
                className="group border border-border rounded-2xl p-5 flex items-center gap-4 hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer bg-white"
              >
                <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", item.color)}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[14px] font-display font-bold text-foreground">{item.title}</h3>
                  <p className="text-[12px] text-muted-foreground font-mono">{item.detail}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

          {/* FAQs */}
          <div className="flex-1 space-y-10">
            {faqs.map((section, sectionIdx) => (
              <div key={section.category} className="faq-section">
                <h2 className="font-display text-[18px] font-bold text-foreground mb-4 pb-3 border-b border-border">
                  {section.category}
                </h2>

                <div className="space-y-2">
                  {section.items.map((item, itemIdx) => {
                    const key = `${sectionIdx}-${itemIdx}`;
                    const isOpen = openItem === key;

                    return (
                      <div key={key}
                        className={cn(
                          "border rounded-2xl overflow-hidden transition-all duration-300 bg-white",
                          isOpen ? "border-primary/30 shadow-md" : "border-border hover:border-primary/20"
                        )}
                      >
                        <button onClick={() => toggleItem(key)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
                        >
                          <span className={cn("text-[14px] pr-4 transition-colors", isOpen ? "font-bold text-foreground" : "text-muted-foreground")}>
                            {item.q}
                          </span>
                          <div className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300",
                            isOpen ? "bg-primary text-white rotate-180" : "bg-secondary text-muted-foreground"
                          )}>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </div>
                        </button>
                        <div className={cn(
                          "overflow-hidden transition-all duration-300",
                          isOpen ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"
                        )}>
                          <div className="px-5 pb-5 text-[13px] text-muted-foreground leading-relaxed">
                            {item.a}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
