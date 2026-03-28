"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

export function ViabusExperience() {
  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-8 mt-32 mb-24">
      <div className="flex flex-col-reverse lg:flex-row gap-16 lg:gap-8 items-center bg-gray-50/50 rounded-[40px] p-8 md:p-16">
        
        {/* Left Section - Image Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-[45%] flex flex-col items-start gap-6 relative"
        >
          {/* Options Pill */}
          <div className="flex items-center gap-2 bg-white rounded-full px-2 py-2 shadow-sm border border-gray-100 mb-2">
             <div className="px-4 py-1.5 rounded-full text-sm font-medium text-gray-500 hover:text-black cursor-pointer transition-colors">Food</div>
             <div className="px-4 py-1.5 rounded-full bg-black text-white text-sm font-medium shadow-md">Seat</div>
             <div className="px-4 py-1.5 rounded-full text-sm font-medium text-gray-500 hover:text-black cursor-pointer transition-colors">WiFi</div>
          </div>

          <div className="relative w-full bg-white rounded-[32px] p-4 flex flex-col md:flex-row gap-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100">
             <div className="w-full md:w-[40%] aspect-square md:aspect-auto md:h-[280px] rounded-2xl overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1570125909232-eb263c85f46c?auto=format&fit=crop&q=80&w=600")' }}
                />
             </div>
             
             <div className="flex-1 flex flex-col justify-center py-4 pr-4">
                <h4 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900">
                  Comfortable seats with excellent legroom
                </h4>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                  Enjoy premium reclining seats with ample legroom, ensuring a relaxing journey from start to finish.
                </p>
                <div className="flex items-center justify-between">
                   <button className="flex items-center gap-2 bg-black text-white px-2 py-2 rounded-full font-medium text-[13px] hover:bg-gray-900 transition-colors">
                     <span className="pl-3 pr-1">Book Now</span>
                     <div className="bg-white text-black rounded-full p-1.5">
                       <ArrowUpRight className="h-3 w-3" />
                     </div>
                   </button>
                   <div className="flex items-center gap-2">
                     <button className="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <ArrowLeft className="h-3 w-3" />
                     </button>
                     <button className="h-8 w-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-900 transition-colors">
                        <ArrowRight className="h-3 w-3" />
                     </button>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Right Section - Text & Features */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-[55%] flex flex-col items-start lg:pl-16 relative"
        >
          <h2 className="text-4xl md:text-[56px] lg:text-[60px] font-light leading-[1.1] text-gray-900 max-w-xl mb-8 tracking-tight">
            Discover Excellence in Travel, Trusted Buses You Can Rely On
          </h2>
          
          <button className="flex items-center gap-4 group mb-16">
             <div className="w-[120px] h-px bg-gray-300 relative overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute inset-0 bg-black"
                />
             </div>
             <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-black transition-colors" />
          </button>

          <div className="flex items-start gap-6 mt-12">
             <div className="w-24 h-24 rounded-full overflow-hidden border-[4px] border-white shadow-xl flex-shrink-0 relative z-10 -ml-12 md:ml-0">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400")' }}
                />
             </div>
             <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 -ml-16 md:-ml-8 pt-6 pr-8 max-w-[320px]">
                <div className="mb-3">
                   <Sparkles className="h-5 w-5 text-yellow-500" />
                </div>
                <p className="text-sm font-medium text-gray-900 leading-relaxed">
                  Compassionate and clear view of modern premium buses...<br />
                  <span className="text-gray-500 text-xs font-normal mt-1 block">Their seating is great and safe.</span>
                </p>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
