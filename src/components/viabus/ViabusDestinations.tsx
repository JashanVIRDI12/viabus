"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Star, ChevronDown } from "lucide-react";
import Link from "next/link";

export function ViabusDestinations() {
  const destinations = [
    {
      id: 1,
      name: "New York to Boston",
      rating: "4.9",
      reviews: "1.2k",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      name: "DC to Philadelphia",
      rating: "4.8",
      reviews: "980",
      image: "https://images.unsplash.com/photo-1570125909232-eb263c85f46c?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 3,
      name: "Miami to Orlando",
      rating: "4.7",
      reviews: "850",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 4,
      name: "LA to Las Vegas",
      rating: "4.9",
      reviews: "2.1k",
      image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="max-w-[1920px] mx-auto px-8 lg:px-16 mt-32 mb-24">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4"
        >
          <div className="border border-gray-200 rounded-full px-5 py-2 text-sm text-gray-800 font-semibold max-w-max shadow-sm">
            Find Route
          </div>
          <h2 className="text-4xl md:text-[56px] font-light text-gray-900 tracking-tight leading-none mt-2">
            Explore Best Routes
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <div className="flex items-center gap-2 border border-gray-200 rounded-full px-6 py-3 text-sm text-gray-800 font-medium cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
            Sort Select
            <ChevronDown className="h-4 w-4" />
          </div>
          <button className="bg-black text-white px-8 py-3 rounded-full font-medium text-sm hover:bg-gray-900 transition-colors shadow-lg">
            View All
          </button>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 mb-16">
        {destinations.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="group relative aspect-[3/4] md:aspect-[4/5] rounded-[32px] overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-shadow duration-300"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url("${dest.image}")` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Top Left Heart */}
            <div className="absolute top-6 left-6 h-12 w-12 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors group-hover:scale-110 duration-300">
              <Heart className="h-5 w-5 text-white" />
            </div>

            {/* Top Right Rating */}
            <div className="absolute top-6 right-6 flex items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-[13px] font-semibold">
              <Star className="h-4 w-4 fill-white text-white" />
              {dest.rating} <span className="text-white/70 font-medium">({dest.reviews})</span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <span className="text-white text-2xl md:text-3xl font-semibold tracking-wide leading-tight flex-1 drop-shadow-lg">
                {dest.name}
              </span>
              <Link href={`/search?from=${dest.name.split(' to ')[0]}&to=${dest.name.split(' to ')[1]}`} className="h-14 w-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform shrink-0">
                <ArrowRight className="h-6 w-6" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-t border-gray-100 pt-10 mt-16 pb-8">
        <div className="flex items-center gap-4">
           <button className="h-14 w-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-500 hover:text-black">
              <ArrowLeft className="h-5 w-5" />
           </button>
           <button className="h-14 w-14 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-900 transition-colors shadow-lg group">
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
        
        <p className="text-gray-500 text-[15px] max-w-md text-right leading-relaxed font-medium">
          A beautifully curated collection of premium routes offering comfort, convenience, and unforgettable journey experiences everywhere.
        </p>
      </div>

    </div>
  );
}
