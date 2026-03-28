"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Bus } from "lucide-react";

export function ViabusIntro() {
  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-8 mt-24 mb-24">
      
      {/* Middle Text Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-2 border border-gray-200 rounded-full px-5 py-2 text-sm text-gray-800 font-medium hover:bg-gray-50 transition-colors cursor-pointer">
          Why choose us
          <ArrowRight className="h-4 w-4" />
        </div>
        
        <h2 className="text-4xl md:text-[56px] lg:text-[64px] font-light text-gray-900 leading-[1.1] tracking-tight">
          Explore Routes, Unmatched Comfort,<br />Your Journey, Our Priority
        </h2>
      </motion.div>

      {/* Bottom Layout Section */}
      <div className="mt-20 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4 flex flex-col items-start gap-8"
        >
          <div className="border border-gray-200 rounded-full px-5 py-2 text-sm text-gray-800 font-medium">
            About Us
          </div>
          <h3 className="text-3xl md:text-[40px] font-medium text-gray-900 leading-[1.15] max-w-sm">
            ViaBus is a trusted platform connecting travelers with top destinations across the country
          </h3>
          <button className="flex items-center gap-2 bg-black text-white px-2 py-2 rounded-full font-medium text-[14px] hover:bg-gray-900 transition-colors mt-4">
            <span className="pl-4 pr-2">Learn More</span>
            <div className="bg-white text-black rounded-full p-2">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </button>
        </motion.div>

        {/* Right Content - Images */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6 relative">
          
          {/* Large Image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-7 relative aspect-[4/5] md:aspect-[3/4] rounded-[32px] overflow-hidden group"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800")' }}
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />
            
            <div className="absolute top-6 left-6">
              <div className="border border-white/40 bg-white/10 backdrop-blur-md text-white rounded-full px-4 py-2 text-sm font-medium">
                Premium Seating
              </div>
            </div>

            <div className="absolute inset-x-6 bottom-24">
               <h4 className="text-white text-2xl font-medium leading-snug">
                 A dedicated platform<br/>offering a wide range of<br/>bus options and services
               </h4>
            </div>

            <div className="absolute bottom-6 left-6">
              <div className="flex items-center gap-2 bg-white text-black rounded-full px-4 py-2 text-sm font-semibold max-w-max shadow-lg">
                <Bus className="h-4 w-4 text-gray-500" />
                Luxury Fleet
              </div>
            </div>

            <div className="absolute bottom-6 right-6">
              <button className="bg-white text-black rounded-full p-3 shadow-lg hover:scale-110 transition-transform">
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          {/* Small Image & Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-5 flex flex-col gap-6"
          >
            <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden group mt-auto">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&q=80&w=600")' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4">
                <div className="border border-white/40 bg-white/10 backdrop-blur-md text-white rounded-full px-4 py-1.5 text-xs font-medium">
                  scenic views
                </div>
              </div>

              <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2 bg-white text-black rounded-full px-3 py-1.5 text-xs font-semibold max-w-max shadow-lg">
                  <MapPin className="h-3 w-3 text-gray-500" />
                  Routes Nationwide
                </div>
              </div>

              <div className="absolute bottom-4 right-4">
                <button className="bg-white text-black rounded-full p-2 shadow-lg hover:scale-110 transition-transform border border-gray-100">
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="pr-4 flex flex-col gap-6">
              <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
                Experience the perfect ride for comfort, safety, and reliability. Where smooth journeys and punctuality go hand in hand...
              </p>
              <div className="flex items-center gap-3">
                 <button className="h-10 w-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <ArrowLeft className="h-4 w-4" />
                 </button>
                 <button className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-900 transition-colors shadow-lg">
                    <ArrowRight className="h-4 w-4" />
                 </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
