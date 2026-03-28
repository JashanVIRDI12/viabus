"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Wifi, Clock, Armchair, CreditCard, Headphones, Sparkles } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "GPS-tracked buses with certified drivers and real-time monitoring.",
  },
  {
    icon: Wifi,
    title: "Free High-Speed WiFi",
    description: "Stay connected throughout your journey with complimentary 5G internet.",
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    description: "99% on-time departure rate or get your money back. No questions asked.",
  },
  {
    icon: Armchair,
    title: "Premium Comfort",
    description: "Extra legroom, reclining seats, and personal charging ports on every seat.",
  },
  {
    icon: CreditCard,
    title: "Flexible Booking",
    description: "Free cancellation up to 24h before departure. Easy rescheduling.",
  },
  {
    icon: Headphones,
    title: "24/7 Priority Support",
    description: "Our dedicated travel experts are available day and night to assist you.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 } as any,
  },
};

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 px-4 sm:px-6 lg:px-10 max-w-[1280px] mx-auto relative overflow-hidden bg-white">
      {/* Decorative background effects */}
      <motion.div 
         animate={{ rotate: -360 }}
         transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-sky-100/50 via-transparent to-transparent opacity-50 pointer-events-none -z-10"
      />

      <div className="text-center mb-20 relative">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={isInView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
           className="inline-flex items-center gap-2 bg-sky-50 border border-sky-100 rounded-full px-5 py-2 mb-6"
        >
          <Sparkles className="w-4 h-4 text-sky-500" />
          <span className="text-[12px] font-black text-sky-900 uppercase tracking-widest">
             Why Choose ViaBus
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1, type: "spring", stiffness: 100 }}
          className="text-[40px] md:text-[56px] font-black text-[#111] tracking-tight leading-[1.1] max-w-2xl mx-auto"
        >
          Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">comfort</span>, designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">travelers</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
          className="text-[18px] text-gray-400 font-medium mt-6 max-w-xl mx-auto"
        >
          Experience the highest standard of road travel. We obsession over every detail to make your journey perfect.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
      >
        {features.map((feature, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative bg-white p-8 rounded-[32px] border border-gray-100 shadow-xl shadow-gray-200/20 hover:border-sky-200 hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-500 overflow-hidden"
          >
            <div className="relative z-10">
               <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center mb-6 border border-sky-100/50 shadow-inner group-hover:bg-sky-500 transition-colors duration-500 relative overflow-hidden"
               >
                  <feature.icon className="w-8 h-8 text-sky-500 group-hover:text-white relative z-10 transition-colors duration-500" />
               </motion.div>
               
               <h3 className="text-[20px] font-black text-[#111] mb-3 group-hover:text-sky-600 transition-colors duration-500">
                  {feature.title}
               </h3>
               
               <p className="text-[15px] text-gray-500 font-medium leading-relaxed group-hover:text-gray-600 transition-colors">
                  {feature.description}
               </p>
            </div>

            {/* Decorative line */}
            <motion.div 
               initial={{ width: 0 }}
               whileInView={{ width: "40px" }}
               transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
               className="h-1 rounded-full bg-gradient-to-r from-sky-400 to-sky-600 mt-8 group-hover:w-[80px] transition-all duration-500"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
