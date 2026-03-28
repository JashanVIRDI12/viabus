"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const logos = [
  "Greyhound", "FlixBus", "Megabus", "RedCoach", "BoltBus",
  "Greyhound", "FlixBus", "Megabus", "RedCoach", "BoltBus",
];

export function Marquee() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className="py-16 border-y border-gray-100 overflow-hidden"
    >
      <div className="flex items-center">
        <div className="flex animate-marquee whitespace-nowrap gap-16">
          {logos.map((name, i) => (
            <span
              key={i}
              className="text-2xl font-bold text-gray-200 select-none tracking-tight"
            >
              {name}
            </span>
          ))}
          {logos.map((name, i) => (
            <span
              key={`dup-${i}`}
              className="text-2xl font-bold text-gray-200 select-none tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
