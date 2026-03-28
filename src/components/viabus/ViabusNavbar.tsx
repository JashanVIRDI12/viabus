"use client";

import Link from "next/link";
import { Search, ArrowUpRight, BusFront, Apple, Play, Download } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ViabusNavbar() {
  const { scrollY } = useScroll();
  
  const background = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 1)", "rgba(255, 255, 255, 0.95)"]
  );
  
  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/routes", label: "Routes" },
    { href: "/offers", label: "Offers" },
    { href: "/fleet", label: "Fleet" },
    { href: "/help", label: "Support" },
  ];

  return (
    <motion.nav
      style={{ background, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between font-sans border-b border-gray-100"
    >
      <div className="flex items-center gap-2 group cursor-pointer">
        <BusFront className="h-6 w-6 text-black group-hover:-rotate-12 transition-transform duration-500" />
        <span className="font-extrabold text-xl tracking-tight text-black">
          via<span className="text-gray-400 font-bold">bus</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-[13px] font-medium text-black hover:opacity-60 transition-opacity"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full font-medium text-[13px] hover:bg-black/90 transition-colors"
        >
          Book Now
          <div className="bg-white text-black rounded-full p-0.5">
            <ArrowUpRight className="h-3 w-3" />
          </div>
        </motion.button>
      </div>
    </motion.nav>
  );
}
