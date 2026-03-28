"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, MapPin, Clock, Bus, TrendingUp, Sparkles } from "lucide-react";
import Link from "next/link";

const routes = [
  {
    id: 1,
    from: "Toronto",
    to: "Montreal",
    duration: "5h 30m",
    price: 45,
    dailyBuses: 8,
    discount: "30% OFF",
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: 2,
    from: "NYC",
    to: "Boston",
    duration: "4h 15m",
    price: 29,
    dailyBuses: 12,
    discount: "40% OFF",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: 3,
    from: "Toronto",
    to: "Ottawa",
    duration: "4h 30m",
    price: 35,
    dailyBuses: 6,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: 4,
    from: "Toronto",
    to: "Niagara Falls",
    duration: "1h 45m",
    price: 18,
    dailyBuses: 10,
    discount: "35% OFF",
    image:
      "https://images.unsplash.com/photo-1489447068241-b3490214e879?auto=format&fit=crop&q=80&w=500",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 } as any,
  },
};

export function PopularRoutes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-10 max-w-[1280px] mx-auto relative">
      {/* Decorative gradient blob */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        className="absolute top-0 right-0 w-[400px] h-[400px] bg-gray-100/50 rounded-full blur-[80px] -z-10"
      />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black shadow-lg shadow-black/10">
              <TrendingUp className="w-4 h-4 text-white" />
            </span>
            <span className="text-[13px] font-black text-black uppercase tracking-widest">
              Trending Destinations
            </span>
          </div>
          <h2 className="text-[36px] md:text-[48px] font-black text-black tracking-tight leading-[1.1]">
            Popular Bus <br className="hidden md:block"/>
            <span className="text-gray-400">
               Routes Today
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
        >
          <Link
            href="/search"
            className="group mt-6 md:mt-0 px-6 py-3 rounded-2xl bg-white border-2 border-gray-100 text-[15px] font-bold text-black flex items-center gap-2 transition-all hover:border-black relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
               Explore all routes
               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gray-50 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {routes.map((route) => (
          <motion.div key={route.id} variants={cardVariants}>
            <Link
              href={`/search?from=${route.from}&to=${route.to}`}
              className="group block bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-xl shadow-gray-200/40 relative hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500"
            >
              <div className="relative h-[220px] overflow-hidden">
                <motion.img
                  src={route.image}
                  alt={`${route.from} to ${route.to}`}
                  className="w-full h-full object-cover grayscale transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                   <motion.div 
                     whileHover={{ scale: 1.1 }}
                     className="bg-black px-3 py-1.5 rounded-xl shadow-lg backdrop-blur-md flex items-center gap-1 border border-white/20 text-white"
                   >
                     <Sparkles className="w-3 h-3 text-white" />
                     <span className="text-[11px] font-black tracking-widest">
                       {route.discount}
                     </span>
                   </motion.div>
                </div>

                {/* Floating Arrow */}
                <motion.div 
                   className="absolute bottom-4 right-4 h-12 w-12 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 border border-white/30"
                >
                   <ArrowRight className="w-5 h-5 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                </motion.div>

                <div className="absolute bottom-4 left-4 right-16">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[16px] font-black text-white">{route.from}</span>
                    <ArrowRight className="w-4 h-4 text-white/50" />
                    <span className="text-[16px] font-black text-white">{route.to}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 group-hover:border-black group-hover:bg-gray-100 transition-colors">
                    <Clock className="w-3.5 h-3.5 text-gray-400 group-hover:text-black" />
                    <span className="text-[12px] font-bold text-gray-500 group-hover:text-black">{route.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 group-hover:border-black group-hover:bg-gray-100 transition-colors">
                    <Bus className="w-3.5 h-3.5 text-gray-400 group-hover:text-black" />
                    <span className="text-[12px] font-bold text-gray-500 group-hover:text-black">{route.dailyBuses} daily</span>
                  </div>
                </div>
                
                <div className="flex items-end justify-between pt-4 border-t border-gray-100 border-dashed">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Starting from</span>
                    <div className="flex items-end gap-1">
                      <span className="text-[24px] font-black text-black leading-none">${route.price}</span>
                    </div>
                  </div>
                  <motion.div 
                     whileHover={{ scale: 1.1 }}
                     className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-black transition-colors"
                  >
                     <MapPin className="w-4 h-4 text-black group-hover:text-white transition-colors" />
                  </motion.div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
