"use client";

import { motion } from "framer-motion";
import { MapPin, CalendarDays, Users, ChevronDown, MapPinOff } from "lucide-react";

export function SunriseHero() {
  return (
    <div className="relative pt-[100px] px-4 md:px-8 max-w-[1600px] mx-auto">
      {/* Hero Image Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full aspect-[16/9] md:aspect-[2/1] lg:aspect-[2.2/1] bg-gray-900 rounded-[40px] overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000")',
            backgroundPosition: "center 50%"
          }}
        />
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-light text-white max-w-5xl leading-tight"
          >
            Discover Top Routes, Compare<br className="hidden md:block" /> Fares, and Book Your Perfect<br className="hidden md:block" /> Journey
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-gray-200 text-sm md:text-base max-w-2xl font-light leading-relaxed"
          >
            Search trusted bus operators for comfortable travel and hassle-free bookings. Find the best<br className="hidden md:block" /> routes across the country in seconds with ease and confidence!
          </motion.p>
        </div>
      </motion.div>

      {/* Floating Search Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 100, damping: 20 }}
        className="relative -mt-16 md:-mt-24 mx-auto max-w-[1200px] w-full px-4"
      >
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col md:flex-row items-center gap-6 justify-between border border-gray-100/50">
          
          <div className="flex-1 flex flex-col gap-2 w-full pl-2">
            <span className="text-gray-900 font-medium text-[15px]">From</span>
            <div className="flex items-center justify-between group cursor-pointer border border-gray-100 rounded-xl px-4 py-3 hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
                <span className="text-gray-900 text-sm font-semibold">New York</span>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
            </div>
          </div>

          <div className="hidden md:block w-px h-16 bg-gray-100" />

          <div className="flex-1 flex flex-col gap-2 w-full">
            <span className="text-gray-900 font-medium text-[15px]">To</span>
            <div className="flex items-center justify-between group cursor-pointer border border-gray-100 rounded-xl px-4 py-3 hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3">
                <MapPinOff className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
                <span className="text-gray-900 text-sm font-semibold">Boston</span>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
            </div>
          </div>

          <div className="hidden md:block w-px h-16 bg-gray-100" />

          <div className="flex-1 flex flex-col gap-2 w-full pr-2">
            <span className="text-gray-900 font-medium text-[15px]">Date</span>
            <div className="flex items-center justify-between group cursor-pointer border border-gray-100 rounded-xl px-4 py-3 hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
                <span className="text-gray-900 text-sm font-semibold">Today</span>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
            </div>
          </div>

          <div className="w-full md:w-auto mt-4 md:mt-0 pt-6">
            <button className="w-full md:w-[180px] bg-black text-white font-medium text-[15px] rounded-xl py-4 hover:bg-gray-900 transition-colors h-[54px] shadow-lg">
              Search Buses
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
