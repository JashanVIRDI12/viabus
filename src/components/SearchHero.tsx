"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import {
  MapPin,
  Calendar as CalendarIcon,
  Users,
  Search,
  ArrowRightLeft,
  ArrowRight,
  PlaneTakeoff,
  Sparkles
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import Image from "next/image";

const CITIES = [
  "Toronto",
  "Montreal",
  "Vancouver",
  "Ottawa",
  "Calgary",
  "Edmonton",
  "Quebec City",
  "Winnipeg",
  "Halifax",
  "Niagara Falls",
];

export function SearchHero() {
  const router = useRouter();
  const [tripType, setTripType] = useState<"one-way" | "round-trip">("one-way");
  const [from, setFrom] = useState("Toronto");
  const [to, setTo] = useState("Montreal");
  const [date, setDate] = useState<Date>(new Date());
  const [returnDate, setReturnDate] = useState<Date>();
  const [passengers, setPassengers] = useState(1);
  const [fromSearch, setFromSearch] = useState("");
  const [toSearch, setToSearch] = useState("");

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = () => {
    const params = new URLSearchParams({
      from,
      to,
      type: tripType,
      date: format(date, "yyyy-MM-dd"),
      passengers: passengers.toString(),
    });
    router.push(`/search?${params.toString()}`);
  };

  const filteredFromCities = CITIES.filter(c => c.toLowerCase().includes(fromSearch.toLowerCase()) && c !== to);
  const filteredToCities = CITIES.filter(c => c.toLowerCase().includes(toSearch.toLowerCase()) && c !== from);

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto min-h-[90vh] flex flex-col justify-center bg-white overflow-hidden">
      
      {/* Decorative Sky Blue Blurs */}
      <motion.div
         animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
         transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
         className="absolute top-[10%] left-[0%] w-[500px] h-[500px] bg-sky-100/60 rounded-full blur-[120px] pointer-events-none -z-10"
      />
      
      {/* Upper Content container */}
      <div className="flex flex-col xl:flex-row items-center justify-between gap-12 xl:gap-20 w-full relative z-10">
         
         {/* Left text */}
         <div className="flex-1 w-full text-center xl:text-left z-20 xl:max-w-xl">
            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, ease: "easeOut" }}
               className="inline-flex items-center gap-2 border border-sky-200 px-4 py-1.5 rounded-full text-[13px] font-bold text-sky-600 uppercase tracking-[0.15em] mb-6 bg-sky-50"
            >
               <Sparkles className="w-4 h-4 text-sky-500" />
               Experience Next-Gen Transit
            </motion.div>

            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
               className="text-[48px] sm:text-[64px] lg:text-[80px] font-black text-[#111] leading-[1.05] tracking-tight mb-6"
            >
               Travel with
               <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600">
                  pure comfort.
               </span>
            </motion.h1>

            <motion.p
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
               className="text-[18px] sm:text-[20px] text-gray-500 font-medium max-w-lg mx-auto xl:mx-0 leading-relaxed"
            >
               Seamless journeys across top destinations. Book your next bus trip in seconds with our ultra&#8209;minimal, blazing fast platform.
            </motion.p>
         </div>

         {/* Right Large Image */}
         <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
            className="flex-1 w-full xl:w-auto relative"
         >
            <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-[32px] overflow-hidden shadow-2xl shadow-sky-900/10 group">
               <img 
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200" 
                  alt="Beautiful Bus Journey" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out coloristic"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
               
               {/* Quick stats floating bubble */}
               <motion.div 
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.8, type: "spring" }}
                 className="absolute bottom-6 left-6 right-6 md:right-auto bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 border border-white/50 shadow-xl"
               >
                  <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-sky-500" />
                  </div>
                  <div>
                    <h4 className="text-[20px] font-black text-[#111] leading-none">10M+</h4>
                    <p className="text-[13px] font-bold text-gray-500">Happy travelers</p>
                  </div>
               </motion.div>
            </div>
         </motion.div>
      </div>

      {/* Floating Centered Search Box */}
      <motion.div
         initial={{ opacity: 0, y: 60 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.4 }}
         className="w-full md:max-w-4xl xl:max-w-[1100px] mt-12 bg-white rounded-[32px] p-3 shadow-[0_20px_50px_-15px_rgba(14,165,233,0.15)] border border-gray-100 mx-auto relative z-20"
      >
         {/* Trip type toggle */}
         <div className="flex justify-center md:justify-start items-center gap-1 mb-3 ml-2">
            {[
              { id: "one-way", label: "One Way" },
              { id: "round-trip", label: "Round Trip" }
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setTripType(type.id as any)}
                className="relative px-6 py-2.5 text-[14px] font-bold transition-colors"
              >
                {tripType === type.id && (
                  <motion.div 
                    layoutId="tripTypeAccent"
                    className="absolute inset-0 bg-sky-50 text-sky-600 rounded-full pointer-events-none"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${tripType === type.id ? "text-sky-600" : "text-gray-500 hover:text-black"}`}>
                  {type.label}
                </span>
              </button>
            ))}
         </div>

         {/* Main Search Panel - Clean White Blocks */}
         <div className="flex flex-col md:flex-row gap-2">
            
            <div className="flex flex-col sm:flex-row flex-1 gap-2 relative">
               {/* From */}
               <div className="flex-1 bg-gray-50/50 hover:bg-gray-50 focus-within:bg-gray-50 focus-within:ring-2 ring-sky-200 rounded-2xl p-4 h-[80px] flex flex-col justify-center px-5 transition-all outline-none border border-transparent shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] relative group/item">
                  <p className="text-[11px] font-bold text-gray-400 group-focus-within/item:text-sky-500 mb-0.5 transition-colors">Leaving From</p>
                  <Popover>
                    <PopoverTrigger className="w-full text-left text-[18px] font-black text-[#111] truncate outline-none bg-transparent cursor-pointer transition-colors">
                        {from}
                    </PopoverTrigger>
                    <PopoverContent className="w-[320px] p-0 rounded-2xl overflow-hidden border-gray-100 shadow-2xl" align="start">
                        <div className="p-3 border-b border-gray-100 bg-white">
                          <input 
                            placeholder="Enter city or station..." 
                            value={fromSearch}
                            onChange={(e) => setFromSearch(e.target.value)}
                            className="w-full bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-100 outline-none focus:border-sky-300 focus:bg-white text-[15px] font-bold transition-all"
                          />
                        </div>
                        <div className="max-h-[250px] overflow-y-auto p-2 space-y-1 bg-white">
                          {filteredFromCities.map(city => (
                            <button 
                              key={city}
                              onClick={() => setFrom(city)}
                              className="w-full text-left px-4 py-3 rounded-xl hover:bg-sky-50 text-[15px] font-bold text-[#111] transition-colors"
                            >
                              {city}
                            </button>
                          ))}
                        </div>
                    </PopoverContent>
                  </Popover>
               </div>

               {/* Swap Button animated */}
               <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center cursor-pointer hover:border-sky-200 hover:text-sky-500 active:scale-95 transition-all" onClick={handleSwap}>
                  <ArrowRightLeft className="w-4 h-4 text-gray-600 transition-colors" />
               </div>

               {/* To */}
               <div className="flex-1 bg-gray-50/50 hover:bg-gray-50 focus-within:bg-gray-50 focus-within:ring-2 ring-sky-200 rounded-2xl p-4 h-[80px] flex flex-col justify-center px-5 sm:pl-8 transition-all outline-none border border-transparent shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] group/item">
                  <p className="text-[11px] font-bold text-gray-400 group-focus-within/item:text-sky-500 mb-0.5 transition-colors">Going To</p>
                  <Popover>
                    <PopoverTrigger className="w-full text-left text-[18px] font-black text-[#111] outline-none bg-transparent whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer transition-colors">
                        {to}
                    </PopoverTrigger>
                    <PopoverContent className="w-[320px] p-0 rounded-2xl overflow-hidden border-gray-100 shadow-2xl" align="start">
                        <div className="p-3 border-b border-gray-100 bg-white">
                          <input 
                            placeholder="Enter city or station..." 
                            value={toSearch}
                            onChange={(e) => setToSearch(e.target.value)}
                            className="w-full bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-100 outline-none focus:border-sky-300 focus:bg-white text-[15px] font-bold transition-all"
                          />
                        </div>
                        <div className="max-h-[250px] overflow-y-auto p-2 space-y-1 bg-white">
                          {filteredToCities.map(city => (
                            <button 
                              key={city}
                              onClick={() => setTo(city)}
                              className="w-full text-left px-4 py-3 rounded-xl hover:bg-sky-50 text-[15px] font-bold text-[#111] transition-colors"
                            >
                              {city}
                            </button>
                          ))}
                        </div>
                    </PopoverContent>
                  </Popover>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-1 md:flex-none gap-2">
               {/* Date */}
               <div className="flex-1 md:w-[200px] bg-gray-50/50 hover:bg-gray-50 focus-within:bg-gray-50 focus-within:ring-2 ring-sky-200 rounded-2xl p-4 h-[80px] flex flex-col justify-center px-5 transition-all outline-none border border-transparent shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] group/item">
                  <p className="text-[11px] font-bold text-gray-400 group-focus-within/item:text-sky-500 mb-0.5 transition-colors">Departure Date</p>
                  <Popover>
                    <PopoverTrigger className="w-full text-left text-[18px] font-black text-[#111] outline-none bg-transparent cursor-pointer transition-colors">
                        {format(date, "MMM d, yyyy")}
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-2xl border border-gray-100 shadow-2xl overflow-hidden bg-white" align="center">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={(d) => d && setDate(d)}
                          disabled={(d) => isBefore(d, startOfDay(new Date()))}
                          initialFocus
                          className="p-4"
                        />
                    </PopoverContent>
                  </Popover>
               </div>

               {/* Passengers */}
               <div className="flex-1 md:w-[160px] bg-gray-50/50 hover:bg-gray-50 focus-within:bg-gray-50 focus-within:ring-2 ring-sky-200 rounded-2xl p-4 h-[80px] flex flex-col justify-center px-4 transition-all outline-none border border-transparent shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] group/item">
                  <p className="text-[11px] font-bold text-gray-400 group-focus-within/item:text-sky-500 mb-0.5 transition-colors text-center sm:text-left">Passengers</p>
                  <div className="flex items-center justify-center sm:justify-start gap-3 mt-1">
                     <button 
                       onClick={() => setPassengers(Math.max(1, passengers - 1))}
                       className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center font-bold text-gray-600 hover:border-sky-300 hover:text-sky-600 active:scale-95 transition-all shadow-sm"
                     >-</button>
                     <span className="text-[18px] font-black text-[#111] min-w-[2ch] text-center">{passengers}</span>
                     <button 
                       onClick={() => setPassengers(Math.min(10, passengers + 1))}
                       className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center font-bold text-gray-600 hover:border-sky-300 hover:text-sky-600 active:scale-95 transition-all shadow-sm"
                     >+</button>
                  </div>
               </div>

               {/* Large Search Button */}
               <motion.button
                  onClick={handleSearch}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full md:w-[140px] h-[80px] rounded-[24px] bg-gradient-to-r from-sky-500 to-sky-600 text-white flex flex-col items-center justify-center gap-1 shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 relative overflow-hidden group/btn"
               >
                  <Search className="w-6 h-6 z-10 relative group-hover/btn:-translate-y-1 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest relative z-10 leading-none">Search</span>
                  <motion.div 
                     className="absolute inset-0 bg-white/20"
                     initial={{ y: "100%" }}
                     whileHover={{ y: "-100%" }}
                     transition={{ duration: 0.5, ease: "easeInOut" }}
                   />
               </motion.button>
            </div>
         </div>
      </motion.div>
    </section>
  );
}
