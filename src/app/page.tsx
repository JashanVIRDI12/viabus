"use client";

import * as React from "react";
import { format } from "date-fns";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Calendar as CalendarIcon, MapPin, ArrowLeftRight, ChevronDown,
  Plus, Minus, Shield, CheckCircle2, Star, Wifi, Armchair,
  Clock, Zap, Headphones, ArrowRight, Quote,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/* ─── data ──────────────────────────────────────────────────────────────── */
const CITIES = [
  "New York", "Boston", "Washington DC", "Philadelphia", "Miami",
  "Orlando", "Los Angeles", "Las Vegas", "Chicago", "Detroit",
  "Houston", "Austin", "Toronto", "Montreal",
];

const POPULAR_ROUTES = [
  { from: "New York", to: "Boston", duration: "4h 15m", price: 35, img: "https://images.unsplash.com/photo-1506501139174-099022df5260?auto=format&fit=crop&q=80&w=600&h=400" },
  { from: "Los Angeles", to: "Las Vegas", duration: "5h 30m", price: 49, img: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?auto=format&fit=crop&q=80&w=600&h=400" },
  { from: "Washington DC", to: "Philadelphia", duration: "2h 45m", price: 25, img: "https://images.unsplash.com/photo-1617581629397-a72507c3de9e?auto=format&fit=crop&q=80&w=600&h=400" },
  { from: "Miami", to: "Orlando", duration: "3h 40m", price: 39, img: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?auto=format&fit=crop&q=80&w=600&h=400" },
];

const TOP_ROUTES = [
  { from: "New York", to: "Boston", price: 35, rating: 4.9, reviews: 1240, departs: "08:00 AM", duration: "4h 15m", type: "Express" },
  { from: "Chicago", to: "Detroit", price: 45, rating: 4.7, reviews: 870, departs: "09:30 AM", duration: "4h 50m", type: "Premium" },
  { from: "Houston", to: "Austin", price: 29, rating: 4.8, reviews: 650, departs: "07:45 AM", duration: "2h 30m", type: "Express" },
  { from: "Miami", to: "Orlando", price: 39, rating: 4.6, reviews: 980, departs: "10:00 AM", duration: "3h 40m", type: "Comfort" },
  { from: "LA", to: "Las Vegas", price: 49, rating: 4.9, reviews: 2100, departs: "06:30 AM", duration: "5h 30m", type: "Premium" },
  { from: "DC", to: "Philadelphia", price: 25, rating: 4.8, reviews: 760, departs: "11:00 AM", duration: "2h 45m", type: "Express" },
  { from: "Boston", to: "New York", price: 35, rating: 4.7, reviews: 1890, departs: "07:00 AM", duration: "4h 15m", type: "Comfort" },
  { from: "Austin", to: "Houston", price: 29, rating: 4.6, reviews: 540, departs: "08:30 AM", duration: "2h 30m", type: "Express" },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.", route: "NYC → Boston", avatar: "SM", rating: 5,
    text: "Absolutely seamless experience. The bus was spotless, on-time, and the seats were incredibly comfortable — way better than the train.",
    img: "/avatar-sarah.png",
  },
  {
    name: "James K.", route: "LA → Las Vegas", avatar: "JK", rating: 5,
    text: "Saved $80 compared to flying. The premium seats recline fully and the WiFi was solid the whole 5 hours. Will never fly this route again.",
    img: "/avatar-james.png",
  },
  {
    name: "Priya R.", route: "Chicago → Detroit", avatar: "PR", rating: 5,
    text: "Real-time tracking meant I knew exactly when to head to the stop. Booking took 2 minutes. This is how travel should feel.",
    img: "/avatar-priya.png",
  },
];

const DEPARTURE_BOARD = [
  { route: "New York → Boston", dep: "06:00 AM", arr: "10:15 AM", seats: 3, price: 35 },
  { route: "LA → Las Vegas", dep: "07:30 AM", arr: "01:00 PM", seats: 14, price: 49 },
  { route: "DC → Philadelphia", dep: "08:00 AM", arr: "10:45 AM", seats: 8, price: 25 },
  { route: "Miami → Orlando", dep: "09:00 AM", arr: "12:40 PM", seats: 1, price: 39 },
  { route: "Chicago → Detroit", dep: "09:30 AM", arr: "02:20 PM", seats: 22, price: 45 },
];

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [from, setFrom] = React.useState(searchParams.get("from") || "");
  const [to, setTo] = React.useState(searchParams.get("to") || "");
  const [passengers, setPassengers] = React.useState(1);
  const [showFromDrop, setShowFromDrop] = React.useState(false);
  const [showToDrop, setShowToDrop] = React.useState(false);
  const [sticky, setSticky] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);

  // Scroll listener for sticky header
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(() => {
    // 1. Hero entrance — staggered with scale + fade
    const tl = gsap.timeline({ delay: 0.1 });
    tl.fromTo(".hero-elem",
      { opacity: 0, y: 24, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" }
    );

    // Ambient blob drift loops removed because targets no longer exist

    // 2. Parallax scrub on hero text
    gsap.to(".hero-parallax", {
      y: 120,
      opacity: 0,
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // 3. Fade-up — trigger at 92% viewport (elements animate as soon as they start appearing)
    const fadeUpEls = gsap.utils.toArray(".gsap-fade-up");
    fadeUpEls.forEach((elem: any) => {
      gsap.fromTo(
        elem,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elem,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // 4. Route/testimonial cards — per-card stagger with small scale pop
    const cardContainers = gsap.utils.toArray(".gsap-card-grid");
    cardContainers.forEach((container: any) => {
      const cards = container.querySelectorAll(".gsap-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: container,
            start: "top 91%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // 5. Departure rows slide in from left
    gsap.fromTo(
      ".gsap-slide-right",
      { opacity: 0, x: -24 },
      {
        opacity: 1,
        x: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".gsap-departures-container",
          start: "top 90%",
        },
      }
    );

    // 6. Heading wipe-up clip (section titles)
    const headings = gsap.utils.toArray(".gsap-heading");
    headings.forEach((h: any) => {
      gsap.fromTo(
        h,
        { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 16 },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: h,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    });

  }, { scope: containerRef });

  React.useEffect(() => {
    const f = searchParams.get("from"); const t = searchParams.get("to");
    if (f) setFrom(f); if (t) setTo(t);
  }, [searchParams]);

  const handleSwap = () => { const tmp = from; setFrom(to); setTo(tmp); };
  const handleSearch = () => {
    if (!from || !to) return;
    router.push(`/search?${new URLSearchParams({ from, to, passengers: String(passengers), date: date ? format(date, "yyyy-MM-dd") : "" })}`);
  };

  const typeColor = (t: string) =>
    t === "Express" ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : t === "Premium" ? "bg-primary/10 text-primary border-primary/20"
    : "bg-amber-50 text-amber-700 border-amber-200";

  const seatsColor = (n: number) =>
    n <= 3 ? "bg-red-100 text-red-700"
    : n <= 10 ? "bg-amber-100 text-amber-700"
    : "bg-emerald-100 text-emerald-700";

  return (
    <main ref={containerRef} className="min-h-screen bg-background font-sans overflow-hidden">
      <Navigation />

      {/* ── STICKY BAR ─────────────────────────────────────────────── */}
      <header
        className={cn(
          "fixed top-0 inset-x-0 h-16 bg-white/96 backdrop-blur-md border-b border-border z-50 shadow-sm flex items-center px-6 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
          sticky ? "translate-y-0 opacity-100 visible" : "-translate-y-[100%] opacity-0 invisible"
        )}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center gap-3">
          <span className="font-display font-extrabold text-primary text-lg shrink-0">ViaBus</span>
          <div className="flex-1 flex gap-2 items-center justify-center max-w-2xl mx-auto">
            <Input value={from} readOnly placeholder="From" className="h-9 max-w-[120px] bg-secondary border-0 text-[13px] rounded-full px-4" />
            <ArrowLeftRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <Input value={to} readOnly placeholder="To" className="h-9 max-w-[120px] bg-secondary border-0 text-[13px] rounded-full px-4" />
            <span className="h-9 px-4 bg-secondary text-[13px] rounded-full hidden sm:flex items-center text-muted-foreground whitespace-nowrap">
              {date ? format(date, "MMM dd") : "Date"}
            </span>
            <span className="h-9 px-4 bg-secondary text-[13px] rounded-full hidden sm:flex items-center text-muted-foreground">
              {passengers} pax
            </span>
          </div>
          <Button onClick={handleSearch} className="bg-primary text-white h-9 rounded-full px-6 text-[13px] font-bold shrink-0 shimmer-btn">Search Buses</Button>
        </div>
      </header>

      {/* ══════════════════════ HERO ════════════════════════════════════ */}
      <section className="hero-section relative h-screen min-h-[680px] max-h-[920px] flex items-end pb-16 overflow-hidden bg-black">
        {/* Background image — full bleed */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-bus.png"
            alt=""
            className="w-full h-full object-cover object-center scale-[1.04] transition-transform duration-[8s] ease-out"
          />
          {/* Multi-layer gradient: dark on left for legibility, subtle bottom vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        {/* Content — left aligned */}
        <div className="hero-parallax relative z-10 w-full max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <p className="hero-elem inline-flex items-center gap-2 font-mono text-[11px] font-bold text-white/60 uppercase tracking-[0.25em] mb-5">
              <span className="w-8 h-px bg-white/40" />
              500+ Routes · Instant Booking
            </p>

            {/* Headline */}
            <h1 className="hero-elem font-display text-[52px] md:text-[68px] lg:text-[80px] font-extrabold text-white leading-[1.0] tracking-tight mb-5">
              Your next<br />
              journey,{" "}
              <em className="not-italic bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-blue-300 to-cyan-300">
                simply booked.
              </em>
            </h1>

            {/* Subtext */}
            <p className="hero-elem text-white/65 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-lg">
              Compare prices, pick your seat, and travel between cities in
              comfort — no hidden fees, no stress.
            </p>

            {/* ── SEARCH CARD ── frosted glass */}
            <div className="hero-elem bg-white/[0.08] backdrop-blur-2xl border border-white/[0.15] rounded-2xl p-3 max-w-2xl shadow-2xl text-left">
              {/* Row 1: From / To */}
              <div className="flex items-stretch bg-white rounded-xl mb-2 relative">
                <div className="flex-1 relative">
                  <Input value={from}
                    onChange={(e) => { setFrom(e.target.value); setShowFromDrop(true); }}
                    onFocus={() => setShowFromDrop(true)}
                    onBlur={() => setTimeout(() => setShowFromDrop(false), 150)}
                    placeholder="From city"
                    className="h-13 bg-transparent border-0 px-5 text-[15px] font-semibold text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  {showFromDrop && (
                    <div className="absolute top-[calc(100%+6px)] left-0 w-60 p-2 rounded-2xl border border-border bg-white shadow-2xl z-50">
                      {CITIES.filter(c => c.toLowerCase().includes(from.toLowerCase())).slice(0, 6).map(city => (
                        <div key={city} onMouseDown={() => { setFrom(city); setShowFromDrop(false); }}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary cursor-pointer text-[13px] text-foreground">
                          <MapPin className="w-4 h-4 text-primary/60 shrink-0" />{city}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center px-2 shrink-0">
                  <button onClick={handleSwap}
                    className="w-9 h-9 rounded-full bg-[#F1F5FF] border border-border flex items-center justify-center hover:border-primary/40 hover:text-primary active:scale-90 transition-all text-muted-foreground">
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 relative">
                  <Input value={to}
                    onChange={(e) => { setTo(e.target.value); setShowToDrop(true); }}
                    onFocus={() => setShowToDrop(true)}
                    onBlur={() => setTimeout(() => setShowToDrop(false), 150)}
                    placeholder="To city"
                    className="h-13 bg-transparent border-0 px-5 text-[15px] font-semibold text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  {showToDrop && (
                    <div className="absolute top-[calc(100%+6px)] right-0 w-60 p-2 rounded-2xl border border-border bg-white shadow-2xl z-50">
                      {CITIES.filter(c => c.toLowerCase().includes(to.toLowerCase())).slice(0, 6).map(city => (
                        <div key={city} onMouseDown={() => { setTo(city); setShowToDrop(false); }}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary cursor-pointer text-[13px] text-foreground">
                          <MapPin className="w-4 h-4 text-primary/60 shrink-0" />{city}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex gap-2">
                <Popover>
                  <PopoverTrigger className={cn("flex-1 h-12 bg-white hover:bg-[#F8FAFF] border-0 flex items-center text-[13px] font-medium rounded-xl px-4 transition-colors text-foreground", !date && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                    {date ? format(date, "EEE, MMM dd") : "Travel date"}
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 rounded-2xl border-border shadow-2xl" align="start">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus className="p-3" />
                  </PopoverContent>
                </Popover>
                <Popover>
                  <PopoverTrigger className="w-32 h-12 bg-white hover:bg-[#F8FAFF] border-0 flex items-center justify-between text-[13px] font-medium rounded-xl px-4 transition-colors text-foreground shrink-0">
                    <span className="font-mono font-semibold">{passengers} pax</span>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </PopoverTrigger>
                  <PopoverContent className="w-44 p-4 rounded-2xl border-border shadow-2xl" align="end">
                    <p className="text-[12px] font-semibold text-muted-foreground uppercase tracking-wider mb-3">Passengers</p>
                    <div className="flex items-center justify-between">
                      <button onClick={() => setPassengers(Math.max(1, passengers - 1))} disabled={passengers <= 1}
                        className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-secondary disabled:opacity-30">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono font-bold text-[22px] text-foreground">{passengers}</span>
                      <button onClick={() => setPassengers(Math.min(9, passengers + 1))} disabled={passengers >= 9}
                        className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-secondary disabled:opacity-30">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
                <Button onClick={handleSearch}
                  className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl text-[15px] font-bold shimmer-btn active:scale-[0.97] transition-transform shrink-0">
                  Search
                </Button>
              </div>
            </div>

            {/* Trust pills */}
            <div className="hero-elem flex flex-wrap items-center gap-4 mt-6 text-[12px] font-medium text-white/60">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />2M+ travelers</span>
              <span className="w-px h-3 bg-white/20" />
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />500+ routes</span>
              <span className="w-px h-3 bg-white/20" />
              <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-sky-400" />Instant e-tickets</span>
              <span className="w-px h-3 bg-white/20" />
              <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />4.8 rated</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2">
          <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest rotate-90 origin-center">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ══════════════════ POPULAR ROUTES CARDS ════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 gsap-fade-up">
            <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">— TRENDING —</p>
            <h2 className="font-display text-[32px] md:text-[40px] font-extrabold text-foreground tracking-tight">
              Popular Routes
            </h2>
            <p className="text-muted-foreground mt-2 text-[15px] max-w-md mx-auto">Most booked routes this week, curated for you.</p>
          </div>

          <div className="gsap-card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {POPULAR_ROUTES.map((r, i) => (
              <div key={i}
                onClick={() => router.push(`/search?from=${r.from}&to=${r.to}`)}
                className="gsap-card group relative rounded-2xl overflow-hidden cursor-pointer border border-border shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt={`${r.from} to ${r.to}`} className="w-full h-44 object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display font-bold text-white text-[17px] leading-tight">
                    {r.from} <ArrowRight className="inline w-4 h-4 mb-0.5" /> {r.to}
                  </p>
                  <p className="text-white/70 text-[12px] mt-0.5 font-mono">{r.duration} · Direct</p>
                </div>
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur rounded-xl px-3 py-1.5">
                  <p className="font-mono font-extrabold text-primary text-[14px]">from ${r.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ TOP ROUTES GRID (like hotel listings) ═══════ */}
      <section className="py-20 bg-[#F6F8FF] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12 gsap-fade-up">
            <div>
              <h2 className="font-display text-[32px] md:text-[40px] font-extrabold text-foreground tracking-tight">
                Explore Our Routes
              </h2>
              <p className="text-muted-foreground mt-2 text-[15px]">Find the perfect route for your next journey.</p>
            </div>
            <button className="hidden md:flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:underline">
              View all routes <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Filter pills */}
          <div className="flex gap-2 mb-8 flex-wrap gsap-fade-up">
            {["All Routes", "Express", "Premium", "Comfort", "Overnight"].map((f, i) => (
              <button key={f}
                className={cn("px-4 py-1.5 rounded-full text-[13px] font-semibold border transition-all",
                  i === 0
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-foreground border-border hover:border-primary/40 hover:text-primary"
                )}>
                {f}
              </button>
            ))}
          </div>

          <div className="gsap-card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOP_ROUTES.map((r, i) => (
              <div key={i}
                className="gsap-card bg-white rounded-2xl border border-border p-5 cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={cn("text-[11px] font-bold px-2.5 py-0.5 rounded-full border", typeColor(r.type))}>
                    {r.type}
                  </span>
                  <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-foreground">{r.rating}</span>
                    <span>({r.reviews.toLocaleString()})</span>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-[20px] text-foreground leading-tight mb-1">
                  {r.from}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground text-[13px] mb-1">
                  <span className="font-mono text-[11px] bg-secondary rounded px-1.5 py-0.5">{r.departs}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span className="font-semibold text-foreground">{r.to}</span>
                </div>
                <p className="font-mono text-[12px] text-muted-foreground mb-5">
                  <Clock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />{r.duration}
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div>
                    <p className="font-mono font-extrabold text-primary text-[22px] leading-none">${r.price}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">per passenger</p>
                  </div>
                  <Button onClick={() => router.push(`/search?from=${r.from}&to=${r.to}`)}
                    className="ml-auto h-9 px-5 bg-primary text-white rounded-xl text-[13px] font-bold hover:bg-primary/90 group-hover:shadow-md transition-all">
                    Book
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ WHY VIABUS ════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — text + stats */}
            <div className="gsap-fade-up">
              <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-4">Why riders choose us</p>
              <h2 className="font-display text-[32px] md:text-[44px] font-extrabold text-foreground tracking-tight leading-[1.1] mb-5">
                Travel that&apos;s built<br />around <span className="text-primary">you.</span>
              </h2>
              <p className="text-muted-foreground text-[16px] leading-relaxed mb-8 max-w-md">
                We partner with verified operators to deliver a travel experience that&apos;s actually enjoyable — from booking to boarding.
              </p>

              {/* Big stat row */}
              <div className="flex gap-8 mb-10">
                <div>
                  <p className="font-mono font-extrabold text-[36px] text-foreground leading-none">2M+</p>
                  <p className="text-muted-foreground text-[13px] mt-1">Happy travelers</p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="font-mono font-extrabold text-[36px] text-foreground leading-none">500+</p>
                  <p className="text-muted-foreground text-[13px] mt-1">Active routes</p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="font-mono font-extrabold text-[36px] text-foreground leading-none">4.8</p>
                  <p className="text-muted-foreground text-[13px] mt-1">Average rating</p>
                </div>
              </div>

              {/* 2x2 feature grid */}
              <div className="gsap-card-grid grid grid-cols-2 gap-4">
                {[
                  { icon: Zap, title: "Instant Booking", desc: "Confirm seats in under 60 seconds.", color: "bg-primary/10 text-primary" },
                  { icon: Wifi, title: "WiFi on Board", desc: "Fast internet on every premium route.", color: "bg-cyan-50 text-cyan-600" },
                  { icon: Armchair, title: "Luxury Coaches", desc: "Verified for comfort and cleanliness.", color: "bg-amber-50 text-amber-600" },
                  { icon: Headphones, title: "24/7 Support", desc: "Real humans, whenever you need help.", color: "bg-emerald-50 text-emerald-600" },
                ].map((item) => (
                  <div key={item.title}
                    className="gsap-card group p-5 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 bg-[#F8F9FC] hover:bg-white"
                  >
                    <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300", item.color)}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-[16px] text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-[13px] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — AI bus interior photo */}
            <div className="gsap-fade-up relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/bus-interior.png"
                  alt="Premium bus interior with luxury seating"
                  className="w-full h-full object-cover"
                />
                {/* Floating badge */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 shadow-xl">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Armchair className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-[14px] text-foreground">Premium Leather Seating</p>
                      <p className="text-muted-foreground text-[12px]">Every seat, every route.</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="font-mono font-bold text-[14px]">4.9</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative blob behind */}
              <div className="absolute -z-10 -bottom-8 -right-8 w-64 h-64 bg-primary/[0.06] rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ LIVE DEPARTURE BOARD ════════════════════════ */}
      <section className="py-20 bg-[#F6F8FF] overflow-hidden gsap-departures-container">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 gsap-fade-up">
            <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">— LIVE —</p>
            <h2 className="font-display text-[32px] md:text-[40px] font-extrabold text-foreground tracking-tight">
              Today&apos;s Departures
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-6 bg-primary text-white text-[12px] font-bold uppercase tracking-wider px-6 py-4">
              <span className="col-span-2">Route</span>
              <span>Departure</span>
              <span>Arrival</span>
              <span>Seats Left</span>
              <span className="text-right">Price</span>
            </div>

            {DEPARTURE_BOARD.map((row, i) => (
              <div key={i}
                className="gsap-slide-right grid grid-cols-6 items-center px-6 py-4 border-b border-border last:border-0 hover:bg-secondary/30 transition-colors group cursor-pointer"
              >
                <span className="col-span-2 font-semibold text-[15px] text-foreground">{row.route}</span>
                <span className="font-mono text-[14px] text-foreground font-semibold">{row.dep}</span>
                <span className="font-mono text-[14px] text-muted-foreground">{row.arr}</span>
                <span>
                  <span className={cn("px-2.5 py-1 rounded-full text-[12px] font-bold", seatsColor(row.seats))}>
                    {row.seats} left
                  </span>
                </span>
                <div className="flex items-center justify-end gap-3">
                  <span className="font-mono font-extrabold text-primary text-[17px]">${row.price}</span>
                  <button
                    onClick={() => router.push(`/search?from=${row.route.split(" → ")[0]}&to=${row.route.split(" → ")[1]}`)}
                    className="h-9 px-4 bg-primary text-white rounded-xl text-[13px] font-bold hover:bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity">
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ TESTIMONIALS ════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14 gsap-fade-up">
            <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-widest mb-3">— REVIEWS —</p>
            <h2 className="font-display text-[32px] md:text-[40px] font-extrabold text-foreground tracking-tight">
              Stories from Our Travelers
            </h2>
            <p className="text-muted-foreground mt-2 text-[15px]">Trusted by over 2 million passengers across North America.</p>
          </div>

          <div className="gsap-card-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name}
                className="gsap-card bg-[#F6F8FF] rounded-2xl p-7 hover:shadow-lg transition-shadow duration-300 border border-border/50"
              >
                <Quote className="w-9 h-9 text-primary/20 mb-5" />
                <p className="text-[15px] text-foreground leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
                  <div>
                    <p className="font-bold text-[14px] text-foreground">{t.name}</p>
                    <p className="text-[12px] text-muted-foreground font-mono">{t.route}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ BOOK YOUR TICKETS CTA ════════════════════════ */}
      <section className="py-24 bg-[#0A0E1A] relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/6 rounded-full blur-[100px]" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Top eyebrow */}
          <div className="text-center mb-16 gsap-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/[0.08] rounded-full px-5 py-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[12px] font-semibold text-white/60">Live Booking — 14 seats just reserved</span>
            </div>
            <h2 className="font-display text-[36px] md:text-[52px] lg:text-[60px] font-extrabold text-white leading-[1.05] tracking-tight mb-5">
              Ready to go?<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-400">Book in seconds.</span>
            </h2>
            <p className="text-white/50 text-[16px] md:text-[18px] leading-relaxed max-w-xl mx-auto">
              Pick your route, choose your seat, and confirm — all under 60 seconds. Zero hidden fees, instant e-ticket delivery.
            </p>
          </div>

          {/* Cards grid */}
          <div className="gsap-card-grid grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {/* Card 1 — Featured route ticket */}
            <div className="gsap-card md:row-span-2 bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-7 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.06)%22%2F%3E%3C%2Fsvg%3E')] pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-bold text-white/60 uppercase tracking-widest">Most Popular</span>
                </div>

                <div className="mb-8">
                  <p className="font-display text-[28px] font-extrabold text-white leading-none mb-1">NYC</p>
                  <div className="flex items-center gap-3 my-3">
                    <div className="flex-1 h-px bg-white/20 relative">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/40" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/40" />
                    </div>
                    <span className="text-[10px] font-bold text-white/40 bg-white/10 px-2 py-0.5 rounded-full">4h 15m</span>
                  </div>
                  <p className="font-display text-[28px] font-extrabold text-white leading-none">Boston</p>
                </div>

                <div className="space-y-3 mb-8">
                  {[
                    { label: "Departure", value: "08:00 AM" },
                    { label: "Class", value: "Express" },
                    { label: "Seat", value: "12A · Window" },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between items-center">
                      <span className="text-white/40 text-[12px]">{item.label}</span>
                      <span className="text-white text-[12px] font-semibold font-mono">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-end justify-between pt-5 border-t border-white/10">
                  <div>
                    <p className="text-[11px] text-white/40 mb-0.5">From</p>
                    <p className="font-mono font-extrabold text-[32px] text-white leading-none">$35</p>
                  </div>
                  <button onClick={() => router.push('/search?from=New York&to=Boston')} className="h-11 px-6 bg-white text-primary rounded-xl text-[13px] font-bold hover:bg-white/90 transition-all active:scale-95 shadow-lg">
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 — Quick stats */}
            <div className="gsap-card bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm rounded-3xl p-7 hover:bg-white/[0.06] transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-[15px]">Instant Confirmation</p>
                  <p className="text-white/40 text-[12px]">E-ticket in your inbox</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { n: "2M+", l: "Passengers" },
                  { n: "500+", l: "Routes" },
                  { n: "98%", l: "On-time" },
                  { n: "4.8★", l: "Rating" },
                ].map(s => (
                  <div key={s.l} className="bg-white/[0.04] rounded-xl p-3 text-center">
                    <p className="font-mono font-extrabold text-[18px] text-white leading-none mb-1">{s.n}</p>
                    <p className="text-[10px] text-white/30 font-medium">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3 — Live departures mini */}
            <div className="gsap-card bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm rounded-3xl p-7 hover:bg-white/[0.06] transition-colors">
              <div className="flex items-center justify-between mb-5">
                <p className="text-white font-bold text-[15px]">Departing Soon</p>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
                </span>
              </div>
              <div className="space-y-2.5">
                {[
                  { route: "NYC → Boston", time: "08:00 AM", seats: 3, price: 35 },
                  { route: "LA → Vegas", time: "09:30 AM", seats: 8, price: 49 },
                  { route: "DC → Philly", time: "10:00 AM", seats: 14, price: 25 },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/[0.03] rounded-xl px-3.5 py-2.5 hover:bg-white/[0.06] transition-colors cursor-pointer group/row"
                    onClick={() => router.push(`/search?from=${r.route.split(' → ')[0]}&to=${r.route.split(' → ')[1]}`)}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-[12px] font-semibold truncate">{r.route}</p>
                      <p className="text-white/30 text-[10px] font-mono">{r.time}</p>
                    </div>
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", r.seats <= 3 ? "bg-red-500/15 text-red-400" : r.seats <= 10 ? "bg-amber-500/15 text-amber-400" : "bg-emerald-500/15 text-emerald-400")}>
                      {r.seats} left
                    </span>
                    <span className="font-mono font-extrabold text-[14px] text-white">${r.price}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover/row:text-white/60 transition-colors shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Card 4 — Trust + CTA spanning bottom two cols */}
            <div className="gsap-card md:col-span-2 bg-gradient-to-r from-white/[0.04] to-white/[0.02] border border-white/[0.06] backdrop-blur-sm rounded-3xl p-7 flex flex-col sm:flex-row items-center gap-8">
              <div className="flex-1">
                <p className="text-white font-display font-extrabold text-[22px] md:text-[26px] leading-tight mb-3">
                  Start your journey today
                </p>
                <p className="text-white/40 text-[14px] leading-relaxed mb-5 max-w-md">
                  Join 2 million+ travelers who book smarter. Compare prices across operators and save up to 40%.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-white/30">
                  {["No hidden fees", "Free cancellation", "24/7 support", "Instant e-tickets"].map(t => (
                    <span key={t} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/70" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3 shrink-0 w-full sm:w-auto">
                <Button onClick={handleSearch}
                  className="h-14 px-10 bg-white text-[#0A0E1A] rounded-2xl text-[15px] font-bold hover:bg-white/90 shadow-[0_0_40px_rgba(26,86,219,0.3)] transition-all duration-300 active:scale-95">
                  Search Routes <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <button onClick={() => router.push('/routes')} className="h-12 px-8 border border-white/10 text-white/60 rounded-2xl text-[14px] font-semibold hover:bg-white/[0.04] hover:text-white/80 transition-all">
                  Browse All Routes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ NEWSLETTER ══════════════════════════════════ */}
      <section className="py-16 bg-white border-t border-border">
        <div className="max-w-xl mx-auto px-6 text-center gsap-fade-up">
          <h2 className="font-display text-[24px] md:text-[30px] font-extrabold text-foreground tracking-tight mb-2">
            Get the best deals first
          </h2>
          <p className="text-muted-foreground text-[14px] mb-7">New routes, flash sales, and travel tips — straight to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com"
              className="flex-1 h-12 px-4 rounded-xl bg-secondary border border-border text-[14px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <button className="h-12 px-7 bg-primary text-white rounded-xl text-[14px] font-bold hover:bg-primary/90 shimmer-btn transition-transform active:scale-[0.97] shrink-0">
              Subscribe
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function Home() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-background" />}>
      <HomeContent />
    </React.Suspense>
  );
}
