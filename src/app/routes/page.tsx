"use client";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  ArrowRight, MapPin, Clock, Star, Search,
  TrendingUp, Zap, Crown, Users
} from "lucide-react";
import Link from "next/link";
import { useRef, useEffect, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

/* ─── DATA ────────────────────────────────────────────────── */
const ALL_ROUTES = [
  {
    from: "New York", to: "Boston", duration: "4h 15m", stops: "Direct",
    price: 35, rating: 4.9, type: "Express",
    img: "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=900&q=80&auto=format&fit=crop",
    tagline: "The Classic Northeast Run",
  },
  {
    from: "Washington DC", to: "Philadelphia", duration: "2h 45m", stops: "Direct",
    price: 25, rating: 4.8, type: "Comfort",
    img: "https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=900&q=80&auto=format&fit=crop",
    tagline: "Capitol to City of Brotherly Love",
  },
  {
    from: "Los Angeles", to: "Las Vegas", duration: "5h 30m", stops: "Direct",
    price: 49, rating: 4.9, type: "Premium",
    img: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=900&q=80&auto=format&fit=crop",
    tagline: "Desert Highway in Style",
  },
  {
    from: "Miami", to: "Orlando", duration: "3h 40m", stops: "Direct",
    price: 39, rating: 4.7, type: "Comfort",
    img: "https://images.unsplash.com/photo-1503891450247-ee5f8ec46dc3?w=900&q=80&auto=format&fit=crop",
    tagline: "Sun & Parks Gateway",
  },
  {
    from: "Chicago", to: "Milwaukee", duration: "1h 30m", stops: "Direct",
    price: 22, rating: 4.8, type: "Express",
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80&auto=format&fit=crop",
    tagline: "The Lakeside Sprint",
  },
  {
    from: "Houston", to: "Austin", duration: "2h 30m", stops: "Direct",
    price: 29, rating: 4.8, type: "Express",
    img: "https://images.unsplash.com/photo-1531218150217-5afc46c80880?w=900&q=80&auto=format&fit=crop",
    tagline: "Texas Two-City Express",
  },
  {
    from: "San Francisco", to: "Los Angeles", duration: "7h 45m", stops: "1 Stop",
    price: 59, rating: 4.7, type: "Premium",
    img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=900&q=80&auto=format&fit=crop",
    tagline: "Coast to Coast California",
  },
  {
    from: "Toronto", to: "Montreal", duration: "5h 30m", stops: "Direct",
    price: 55, rating: 4.6, type: "Premium",
    img: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=900&q=80&auto=format&fit=crop",
    tagline: "Canada's Cultural Corridor",
  },
  {
    from: "Seattle", to: "Portland", duration: "3h 15m", stops: "Direct",
    price: 32, rating: 4.9, type: "Express",
    img: "https://images.unsplash.com/photo-1501871732394-eccc65227089?w=900&q=80&auto=format&fit=crop",
    tagline: "Pacific Northwest Trail",
  },
  {
    from: "Denver", to: "Salt Lake City", duration: "6h 45m", stops: "1 Stop",
    price: 65, rating: 4.5, type: "Premium",
    img: "https://images.unsplash.com/photo-1573210815928-f9c6ee6f62b6?w=900&q=80&auto=format&fit=crop",
    tagline: "Rockies to the Red Desert",
  },
  {
    from: "Phoenix", to: "Tucson", duration: "1h 45m", stops: "Direct",
    price: 19, rating: 4.7, type: "Comfort",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&auto=format&fit=crop",
    tagline: "Arizona's Fastest Connection",
  },
  {
    from: "Nashville", to: "Memphis", duration: "3h 15m", stops: "Direct",
    price: 34, rating: 4.8, type: "Comfort",
    img: "https://images.unsplash.com/photo-1545419913-775e3e76ef00?w=900&q=80&auto=format&fit=crop",
    tagline: "Music City to the Blues",
  },
];

const TYPE_META: Record<string, { icon: typeof Zap; color: string; bg: string; pill: string }> = {
  Express: { icon: Zap,       color: "text-blue-600",   bg: "bg-blue-100",   pill: "bg-blue-600 text-white" },
  Premium: { icon: Crown,     color: "text-violet-600", bg: "bg-violet-100", pill: "bg-violet-600 text-white" },
  Comfort: { icon: Users,     color: "text-emerald-600",bg: "bg-emerald-100",pill: "bg-emerald-600 text-white" },
};

const FILTERS = ["All", "Express", "Premium", "Comfort"] as const;
type Filter = typeof FILTERS[number];

/* ─── INTERSECTION-OBSERVER ANIMATION HOOK ──────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "1";
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/* ─── ROUTE CARD ─────────────────────────────────────────── */
function RouteCard({ route, idx }: { route: typeof ALL_ROUTES[0]; idx: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Set the stagger delay immediately so it's ready before the observer fires
    el.style.setProperty("--delay", `${idx * 55}ms`);
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [idx]);

  const meta = TYPE_META[route.type] ?? TYPE_META.Express;
  const Icon = meta.icon;

  return (
    <Link
      ref={ref}
      href={`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}
      className="route-card group block rounded-2xl overflow-hidden bg-white border border-[#E4E7F0] hover:border-[#1A56DB]/30 hover:shadow-2xl hover:-translate-y-1.5 duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#EEF2FF]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={route.img}
          alt={`${route.from} to ${route.to}`}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.08]"
          loading="lazy"
          decoding="async"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Type pill – top left */}
        <div className="absolute top-3 left-3">
          <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide", meta.pill)}>
            <Icon className="w-2.5 h-2.5" />
            {route.type}
          </span>
        </div>

        {/* Price – top right */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-sm">
          <span className="font-mono font-black text-[#1A56DB] text-[14px]">${route.price}</span>
        </div>

        {/* Bottom bar on image */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-end justify-between">
          <p className="text-white/80 text-[11px] font-medium leading-tight">{route.tagline}</p>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-white text-[12px] font-bold">{route.rating}</span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-[15px] text-[#0F172A] group-hover:text-[#1A56DB] transition-colors duration-200 flex items-center gap-1.5">
            {route.from}
            <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:translate-x-0.5 transition-transform duration-200" />
            {route.to}
          </h3>
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-[12px] text-[#64748B]">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#CBD5E1]" />
            {route.stops}
          </span>
          <span className="w-px h-3 bg-[#E4E7F0]" />
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#CBD5E1]" />
            {route.duration}
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── FEATURED HERO CARD ─────────────────────────────────── */
function FeaturedCard({ route }: { route: typeof ALL_ROUTES[0] }) {
  const ref = useReveal(0.05);
  return (
    <div ref={ref} className="reveal-block">
      <Link
        href={`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}
        className="group relative block rounded-3xl overflow-hidden aspect-[21/9] bg-[#EEF2FF]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={route.img}
          alt={`${route.from} to ${route.to}`}
          className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.04]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-10">
          <p className="text-white/60 text-[12px] font-mono uppercase tracking-widest mb-2">Featured Route</p>
          <h2 className="font-display font-black text-[36px] md:text-[48px] text-white leading-[1.05] mb-3">
            {route.from} → {route.to}
          </h2>
          <p className="text-white/70 text-[15px] mb-5 max-w-md">{route.tagline}</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 bg-white text-[#1A56DB] font-bold text-[14px] px-5 py-2.5 rounded-xl shadow-lg group-hover:bg-[#EEF2FF] transition-colors duration-200">
              From ${route.price}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <div className="flex items-center gap-1.5 text-white/80 text-[13px]">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{route.rating}</span>
              <span className="text-white/50">· {route.duration}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────── */
export default function RoutesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = ALL_ROUTES.filter((r) => {
    const q = search.toLowerCase();
    const hit = `${r.from} ${r.to}`.toLowerCase().includes(q);
    return hit && (filter === "All" || r.type === filter);
  });

  const featuredRoute = ALL_ROUTES[0]; // NY→Boston as hero

  return (
    <main className="min-h-screen bg-[#F8F9FC] flex flex-col font-sans">
      <Navigation />

      {/* ── Hero Banner ─────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FF] via-[#F3F6FF] to-[#F8F9FC] pt-24 pb-10">
        {/* background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-64 -right-32 w-[700px] h-[700px] bg-[#1A56DB]/[0.04] rounded-full blur-[160px]" />
          <div className="absolute -bottom-32 left-0 w-[500px] h-[500px] bg-cyan-400/[0.03] rounded-full blur-[130px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Label + heading */}
          <div className="hero-enter mb-8">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#1A56DB] uppercase tracking-widest mb-3 bg-[#EEF2FF] px-3 py-1 rounded-full">
              <TrendingUp className="w-3 h-3" />
              Explore All Routes
            </span>
            <h1 className="font-display text-[38px] md:text-[54px] font-black text-[#0F172A] tracking-tight leading-[1.06] mt-2">
              Where do you want
              <br />
              <span className="text-[#1A56DB]">to go today?</span>
            </h1>
          </div>

          {/* Search + Filter row */}
          <div className="hero-enter-2 flex flex-col sm:flex-row gap-3 max-w-3xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search cities, e.g. New York"
                className="w-full h-13 pl-11 pr-4 rounded-2xl border border-[#E4E7F0] bg-white text-[14px] text-[#0F172A] placeholder:text-[#CBD5E1] shadow-sm focus:outline-none focus:border-[#1A56DB]/40 focus:ring-3 focus:ring-[#1A56DB]/10 transition-all"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-0.5 sm:pb-0">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "h-13 px-5 rounded-2xl text-[13px] font-bold border transition-all whitespace-nowrap",
                    f === filter
                      ? "bg-[#1A56DB] text-white border-[#1A56DB] shadow-md"
                      : "bg-white text-[#64748B] border-[#E4E7F0] hover:border-[#1A56DB]/30 hover:text-[#1A56DB]"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-6 py-4">
        <div className="flex items-center justify-between text-[13px] text-[#64748B]">
          <span>
            <span className="font-bold text-[#0F172A]">{filtered.length}</span> routes available
          </span>
          {filtered.length > 0 && (
            <span>
              From{" "}
              <span className="font-mono font-black text-[#1A56DB]">
                ${Math.min(...filtered.map((r) => r.price))}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <section className="flex-1 max-w-7xl mx-auto w-full px-6 pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-[48px] mb-4">🗺️</p>
            <p className="font-display font-bold text-[20px] text-[#0F172A] mb-2">No routes found</p>
            <p className="text-[#64748B] text-[14px] mb-6">Try a different city name or filter.</p>
            <button
              onClick={() => { setSearch(""); setFilter("All"); }}
              className="text-[#1A56DB] font-bold text-[14px] border border-[#1A56DB]/30 px-5 py-2.5 rounded-xl hover:bg-[#EEF2FF] transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {/* Featured card — only show when not filtered */}
            {filter === "All" && search === "" && (
              <div className="mb-8">
                <FeaturedCard route={featuredRoute} />
              </div>
            )}

            {/* Grid of cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered
                .filter((_, i) => !(filter === "All" && search === "" && i === 0)) // skip featured
                .map((route, i) => (
                  <RouteCard key={`${route.from}-${route.to}`} route={route} idx={i} />
                ))}
            </div>
          </>
        )}
      </section>

      {/* ── Charter CTA ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto w-full px-6 pb-16">
        <div className="relative overflow-hidden rounded-3xl">
          {/* Background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1600&q=80&auto=format&fit=crop"
            alt="Charter bus"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#1A56DB]/70 to-cyan-600/60" />

          <div className="relative z-10 py-16 px-10 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="font-mono text-white/60 text-[11px] uppercase tracking-widest mb-2">Private Hire</p>
              <h2 className="font-display font-black text-[28px] md:text-[36px] text-white leading-tight mb-2">
                Need a custom route?
              </h2>
              <p className="text-white/70 text-[15px] max-w-md">
                Request a charter for your team, event, or group. We handle everything — custom routing, dedicated driver, and 24/7 support.
              </p>
            </div>
            <Link href="/charter"
              className="shrink-0 inline-flex items-center gap-2.5 bg-white text-[#1A56DB] font-bold text-[14px] px-7 py-4 rounded-2xl hover:bg-[#EEF2FF] transition-all shadow-xl active:scale-95 group"
            >
              Request Charter
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
