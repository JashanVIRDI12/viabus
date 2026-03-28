"use client";

import Link from "next/link";
import { BusFront, ArrowUpRight } from "lucide-react";

const footerLinks = {
  "Travel": [
    { label: "Search Buses", href: "/" },
    { label: "Popular Routes", href: "/routes" },
    { label: "Our Fleet", href: "/fleet" },
  ],
  "Deals": [
    { label: "Current Offers", href: "/offers" },
    { label: "Group Bookings", href: "/" },
    { label: "Student Discount", href: "/offers" },
  ],
  "Support": [
    { label: "Help Center", href: "/help" },
    { label: "Cancel Ticket", href: "/help" },
    { label: "Terms & Privacy", href: "/help" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="h-8 w-8 rounded-lg bg-zinc-900 flex items-center justify-center">
                <BusFront className="h-4 w-4 text-white" />
              </div>
              <span className="text-[16px] text-zinc-900">
                <span className="font-semibold">via</span>
                <span className="text-zinc-400">bus</span>
              </span>
            </Link>
            <p className="text-[13px] text-zinc-400 max-w-[280px] leading-relaxed">
              The comfortable way to travel between cities. Book your next journey and ride with confidence.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[12px] font-medium uppercase tracking-wider text-zinc-400 mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group text-[13px] text-zinc-500 hover:text-zinc-900 transition-colors flex items-center gap-1"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-zinc-400">
            © 2026 ViaBus Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "Instagram", "LinkedIn"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[12px] text-zinc-400 hover:text-zinc-900 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
