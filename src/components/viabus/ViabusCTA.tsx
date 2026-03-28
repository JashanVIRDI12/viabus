"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, ArrowUpRight } from "lucide-react";

export function ViabusCTA() {
  const images = [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1570125909232-eb263c85f46c?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <div className="bg-gray-50/50 pt-32 pb-24 overflow-hidden relative">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 flex flex-col items-center">
        
        {/* Header content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center gap-6"
        >
          <div className="border border-gray-200 rounded-full px-5 py-2 text-sm text-gray-800 font-medium bg-white">
            Booking Process <ArrowRight className="h-4 w-4 inline ml-2" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-light text-gray-900 tracking-tight leading-tight max-w-4xl">
            Trusted Operators, Seamless Booking — Travel Now!
          </h2>
          <p className="text-gray-500 max-w-2xl font-medium leading-relaxed mt-2">
            Discover a fast, secure, and hassle-free way to reserve your seats on the finest luxury coaches.
          </p>

          <button className="flex items-center gap-2 bg-black text-white px-2 py-2 rounded-full font-medium text-[15px] shadow-xl hover:bg-gray-900 transition-transform hover:scale-105 mt-6">
            <span className="pl-4 pr-2">Book A Ticket</span>
            <div className="bg-white text-black rounded-full p-2">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </button>
        </motion.div>

        {/* Logos */}
        <div className="w-full flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-20 opacity-40 grayscale">
          <span className="text-2xl font-bold tracking-tighter">Ourbus</span>
          <span className="text-2xl font-black italic">Greyhound</span>
          <span className="text-2xl font-sans tracking-wide">Megabus</span>
          <span className="text-2xl font-serif font-bold text-green-800">FlixBus</span>
          <span className="text-2xl font-light tracking-widest uppercase">Peter Pan</span>
        </div>

        {/* Scattered Image Layout */}
        <div className="mt-32 w-full grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 relative max-w-[1200px] mx-auto">
           {/* Semi Circle subtle background line */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] rounded-[100%] border border-gray-200 opacity-50 pointer-events-none -z-10" />

           <motion.div 
             initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
             className="w-full aspect-square rounded-[32px] overflow-hidden shadow-lg mt-12"
           >
             <div className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${images[0]})` }} />
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
             className="w-full aspect-[3/4] rounded-[32px] overflow-hidden shadow-lg -mt-8"
           >
             <div className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${images[1]})` }} />
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
             className="w-full aspect-[4/5] rounded-[32px] bg-black text-white p-8 flex flex-col justify-between shadow-2xl relative z-20 mt-8"
           >
             <h4 className="text-2xl font-medium leading-[1.2]">
               Join our community of travelers who prefer a very unforgettable journey <ArrowRight className="inline h-5 w-5 ml-1" />
             </h4>
             <button className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
               <ArrowUpRight className="h-5 w-5" />
             </button>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
             className="w-full aspect-square rounded-[32px] overflow-hidden shadow-lg mt-24"
           >
             <div className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${images[2]})` }} />
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
             className="w-full aspect-[3/4] rounded-[32px] overflow-hidden shadow-lg -mt-12"
           >
             <div className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${images[3]})` }} />
           </motion.div>
        </div>

        {/* Testimonial */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-40 text-center max-w-3xl flex flex-col items-center relative z-10"
        >
          <div className="px-6 py-2 rounded-full border border-gray-200 text-xs font-semibold mb-8 bg-white uppercase tracking-widest text-gray-500 shadow-sm">
             Testimonials <ArrowUpRight className="h-3 w-3 inline ml-1" />
          </div>
          <h3 className="text-2xl md:text-3xl font-medium text-gray-900 leading-snug">
             "We are dedicated to exceptional service, ensuring more than just a place to sit — we curate an uplifting journey filled with relaxation and unforgettable experiences."
          </h3>
          <div className="flex items-center gap-4 mt-8">
             <div className="h-12 w-12 rounded-full border-[3px] border-white shadow-md overflow-hidden bg-gray-200">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100")' }} />
             </div>
             <div className="text-left">
                <p className="text-sm font-semibold text-gray-900">Sarah Jenkins</p>
                <p className="text-xs text-gray-500 font-medium">Frequent Traveler, NY to DC</p>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
