"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BusFront, Menu, X, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Only show transparent white-text nav on the homepage hero
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll(); // run on mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // transparent = homepage AND not scrolled past hero
  const transparent = isHome && !scrolled;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/routes", label: "Routes" },
    { href: "/fleet", label: "Fleet" },
    { href: "/charter", label: "Charter" },
    { href: "/help", label: "Help" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        transparent
          ? "bg-transparent border-b border-transparent"
          : "bg-white/95 backdrop-blur-xl border-b border-border shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-[68px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 bg-primary rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 shadow-sm">
              <BusFront className="h-4 w-4 text-white" />
            </div>
            <span className={cn(
              "text-[18px] tracking-tight transition-colors duration-500",
              transparent ? "text-white" : "text-foreground"
            )}>
              <span className="font-display font-bold">Via</span>
              <span className={cn(
                "font-display transition-colors duration-500",
                transparent ? "text-white/75" : "text-muted-foreground"
              )}>Bus</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.label} href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-[14px] rounded-lg transition-all duration-200",
                    transparent
                      ? isActive
                        ? "text-white font-semibold"
                        : "text-white/80 hover:text-white"
                      : isActive
                        ? "text-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className={cn(
                      "absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full transition-colors duration-500",
                      transparent ? "bg-white" : "bg-primary"
                    )} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Link href="/"
              className={cn(
                "group inline-flex items-center gap-1.5 text-[13px] font-bold px-5 py-2.5 rounded-xl transition-all duration-300 active:scale-95",
                transparent
                  ? "bg-white text-primary hover:bg-white/90 shadow-lg"
                  : "text-white bg-primary hover:bg-primary/90 shadow-sm hover:shadow-md"
              )}
            >
              Book Tickets
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "md:hidden p-2 transition-colors",
              transparent ? "text-white hover:text-white/80" : "text-foreground hover:text-primary"
            )}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={cn(
        "md:hidden overflow-hidden transition-all duration-300",
        isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="bg-white/95 backdrop-blur-xl border-t border-border px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} onClick={() => setIsOpen(false)}
              className={cn(
                "block px-4 py-3 rounded-xl text-[15px] transition-colors",
                pathname === link.href
                  ? "bg-primary/5 text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-border">
            <Link href="/" onClick={() => setIsOpen(false)}
              className="block text-center text-[14px] font-bold text-white bg-primary px-4 py-3 rounded-xl hover:bg-primary/90 transition-colors"
            >
              Book Tickets
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
