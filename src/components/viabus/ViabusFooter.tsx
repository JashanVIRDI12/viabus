"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Bus } from "lucide-react";
import Link from "next/link";

export function ViabusFooter() {
  return (
    <footer className="relative bg-white pt-32 pb-8 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        
        {/* Navigation & Links */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
           <div className="flex flex-col items-start gap-6">
              <div className="flex items-center gap-2 group cursor-pointer mb-4">
                 <Bus className="h-8 w-8 text-black" />
                 <span className="font-extrabold text-3xl tracking-tight text-black">
                   via<span className="text-gray-400 font-bold">bus</span>
                 </span>
              </div>
              <p className="text-gray-500 font-medium max-w-sm leading-relaxed text-sm">
                 We are a premium platform offering a wide array of excellent bus options and unparallel travel experiences across the nation.
              </p>
           </div>
           
           <div className="flex items-center gap-6 text-sm font-semibold tracking-wide text-gray-800">
             <Link href="/about" className="hover:text-black cursor-pointer transition-colors">About</Link>
             <span className="text-gray-300">•</span>
             <Link href="/help" className="hover:text-black cursor-pointer transition-colors">FAQ</Link>
             <span className="text-gray-300">•</span>
             <Link href="/contact" className="hover:text-black cursor-pointer transition-colors">Contact</Link>
           </div>
        </div>

        {/* Huge Text & Image overlay */}
        <div className="relative w-full flex items-center justify-center -mb-8 md:-mb-12">
           <motion.h1 
             initial={{ y: 50, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="text-[12vw] font-black tracking-tighter text-black uppercase leading-none text-center w-full"
           >
             viabus— contact
           </motion.h1>

           <motion.div 
             initial={{ scale: 0, rotate: -15 }}
             whileInView={{ scale: 1, rotate: 0 }}
             viewport={{ once: true }}
             transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
             className="absolute right-0 bottom-12 md:bottom-24 w-24 h-32 md:w-36 md:h-48 md:right-32 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white rotate-6 hidden sm:block"
           >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400")' }}
              />
           </motion.div>
        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-medium pt-8 mt-12 border-t border-gray-100">
          <p>© 2026 Viabus. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span className="hover:text-black cursor-pointer transition-colors">Facebook</span>
            <span className="hover:text-black cursor-pointer transition-colors">Twitter</span>
            <span className="hover:text-black cursor-pointer transition-colors">Instagram</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
