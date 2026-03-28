"use client";

import { motion } from "framer-motion";
import { MapPin, CalendarDays, Users, ChevronDown, Repeat, MapPinOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ViabusHero() {
  const router = useRouter();
  const [from, setFrom] = useState("New York, NY");
  const [to, setTo] = useState("Boston, MA");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [passengers, setPassengers] = useState("1");

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to search page with query params
    const searchParams = new URLSearchParams({
      from,
      to,
      date,
      passengers,
    });
    router.push(`/search?${searchParams.toString()}`);
  };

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
        <form 
          onSubmit={handleSearch}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col xl:flex-row items-center gap-6 xl:gap-4 justify-between border border-gray-100/50"
        >
          
          {/* Origin & Destination combined */}
          <div className="flex-1 flex flex-col sm:flex-row gap-4 xl:gap-4 w-full relative">
            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="from" className="text-gray-900 font-medium text-[15px] pl-1 cursor-pointer">Leaving from</label>
              <div className="flex items-center justify-between group border border-gray-200 rounded-xl px-4 py-3 hover:border-black focus-within:border-black transition-colors bg-gray-50/50">
                <div className="flex items-center gap-3 w-full">
                  <MapPin className="h-5 w-5 text-gray-400 group-focus-within:text-black transition-colors shrink-0" />
                  <input 
                    id="from"
                    type="text" 
                    placeholder="City or Stop" 
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    required
                    className="bg-transparent text-gray-900 text-[15px] font-semibold outline-none w-full placeholder:text-gray-400 placeholder:font-medium" 
                  />
                </div>
              </div>
            </div>

            {/* Interchange Icon */}
            <div 
              onClick={handleSwap}
              className="hidden sm:flex absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 h-8 w-8 bg-white border border-gray-200 rounded-full items-center justify-center z-10 shadow-sm cursor-pointer hover:bg-gray-50 hover:scale-105 transition-all"
            >
               <Repeat className="h-4 w-4 text-gray-600" />
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="to" className="text-gray-900 font-medium text-[15px] pl-1 cursor-pointer">Going to</label>
              <div className="flex items-center justify-between group border border-gray-200 rounded-xl px-4 py-3 hover:border-black focus-within:border-black transition-colors bg-gray-50/50">
                <div className="flex items-center gap-3 w-full">
                  <MapPinOff className="h-5 w-5 text-gray-400 group-focus-within:text-black transition-colors shrink-0" />
                  <input 
                    id="to"
                    type="text" 
                    placeholder="City or Stop" 
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    required
                    className="bg-transparent text-gray-900 text-[15px] font-semibold outline-none w-full placeholder:text-gray-400 placeholder:font-medium" 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden xl:block w-px h-16 bg-gray-200 mx-2" />

          {/* Date & Passenger */}
          <div className="flex-1 flex flex-col sm:flex-row gap-4 xl:gap-4 w-full">
            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="date" className="text-gray-900 font-medium text-[15px] pl-1 cursor-pointer">Date</label>
              <div className="flex items-center justify-between group border border-gray-200 rounded-xl px-4 py-3 hover:border-black focus-within:border-black transition-colors bg-gray-50/50 relative overflow-hidden">
                <div className="flex items-center gap-3 w-full">
                  <CalendarDays className="h-5 w-5 text-gray-400 group-focus-within:text-black transition-colors shrink-0" />
                  <input 
                    id="date"
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="bg-transparent text-gray-900 text-[15px] font-semibold outline-none w-full cursor-pointer" 
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="passengers" className="text-gray-900 font-medium text-[15px] pl-1 cursor-pointer">Passenger(s)</label>
              <div className="flex items-center justify-between group border border-gray-200 rounded-xl px-4 py-3 hover:border-black focus-within:border-black transition-colors bg-gray-50/50">
                <div className="flex items-center gap-3 w-full">
                  <Users className="h-5 w-5 text-gray-400 group-focus-within:text-black transition-colors shrink-0" />
                  <select 
                    id="passengers"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="bg-transparent text-gray-900 text-[15px] font-semibold outline-none w-full cursor-pointer appearance-none"
                  >
                    {[1,2,3,4,5,6].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                    ))}
                  </select>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="w-full xl:w-auto mt-4 xl:mt-0 pt-[28px] shrink-0">
            <button 
              type="submit"
              className="w-full xl:w-[160px] 2xl:w-[200px] bg-black text-white font-semibold text-[16px] rounded-xl py-4 hover:bg-gray-900 transition-colors h-[52px] shadow-lg flex items-center justify-center"
            >
              Search Buses
            </button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
