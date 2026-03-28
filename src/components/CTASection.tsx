"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Download, Bus, Zap, Mail, QrCode } from "lucide-react";

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  // 3D Parallax Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalized coordinates (-0.5 to 0.5)
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-10 max-w-[1280px] mx-auto perspective-1000 bg-white">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-[40px] overflow-hidden bg-[#0A0A0A] shadow-2xl shadow-sky-900/10 border border-gray-800"
      >
         {/* Monochromatic Grid & Soft Sky Glow Background */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
         
         <motion.div
            animate={{ 
               scale: [1, 1.2, 0.9, 1],
               rotate: [0, 90, 180, 270, 360],
               opacity: [0.1, 0.15, 0.1]
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-sky-500 blur-[140px] pointer-events-none"
            style={{ transform: "translateZ(-50px)" }} // Fake depth
         />

        <div 
           className="relative z-10 px-8 md:px-16 py-20 md:py-24"
           style={{ transform: "translateZ(50px)" }} // Push content out
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left max-w-2xl">
              <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={isInView ? { opacity: 1, x: 0 } : {}}
                 transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
                 className="inline-flex items-center gap-2 border border-sky-500/30 rounded-full px-5 py-2 mb-8 bg-sky-500/10"
              >
                <Zap className="w-4 h-4 text-sky-400" />
                <span className="text-[12px] font-black text-sky-300 uppercase tracking-widest">
                   The Travel Club
                </span>
              </motion.div>
              
              <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 animate={isInView ? { opacity: 1, y: 0 } : {}}
                 transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                 className="text-[40px] md:text-[56px] font-black text-white tracking-tight leading-[1.1] mb-6"
              >
                Never miss out on
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600">
                  flash sales & routes
                </span>
              </motion.h2>

              <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 animate={isInView ? { opacity: 1, y: 0 } : {}}
                 transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
                 className="text-[18px] text-gray-400 font-medium mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                Subscribe now and get price drop alerts, flash sales, and exclusive discount codes delivered straight to your inbox.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto lg:mx-0"
              >
                <div className="relative flex-1 group">
                   <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-sky-400 transition-colors" />
                   <input
                     type="email"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="Enter your email address..."
                     required
                     className="w-full h-[64px] pl-14 pr-6 rounded-[20px] bg-white/5 border border-white/10 text-white placeholder:text-gray-600 text-[16px] font-bold focus:outline-none focus:bg-white/10 focus:border-sky-500/50 transition-all backdrop-blur-xl"
                   />
                </div>
                
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="h-[64px] px-10 rounded-[20px] bg-sky-500 hover:bg-sky-400 text-white font-black text-[15px] uppercase tracking-widest flex items-center justify-center gap-3 transition-colors relative overflow-hidden group/btn shadow-[0_0_40px_-10px_rgba(14,165,233,0.5)]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                     {sent ? (
                       <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center gap-2"
                       >
                         <CheckCircle2 className="w-5 h-5" />
                         Subscribed
                       </motion.div>
                     ) : (
                       <>
                         Subscribe
                         <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                       </>
                     )}
                  </span>
                </motion.button>
              </motion.form>
            </div>

            {/* Right side — Floating App Preview */}
            <motion.div 
               initial={{ opacity: 0, x: 40, rotateY: 20 }}
               animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
               transition={{ delay: 0.6, duration: 1, type: "spring", bounce: 0.3 }}
               className="relative lg:w-[360px]"
               style={{ transform: "translateZ(80px)" }} // Extra pop out
            >
               <div className="bg-[#111] border border-gray-800 rounded-[40px] p-8 text-center relative overflow-hidden group hover:border-gray-700 transition-colors shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-bl-[100px] pointer-events-none" />
                  
                  <motion.div 
                     whileHover={{ rotate: 5, scale: 1.1 }}
                     transition={{ type: "spring", stiffness: 300 }}
                     className="w-20 h-20 rounded-[24px] bg-gray-900 border border-gray-800 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-black group-hover:bg-black transition-colors"
                  >
                     <Bus className="w-10 h-10 text-sky-400" />
                  </motion.div>
                  
                  <h3 className="text-[24px] font-black text-white mb-2">
                    ViaBus Mobile
                  </h3>
                  <p className="text-[14px] text-gray-500 font-medium mb-8 leading-relaxed px-4">
                    Book tickets, track your bus, and manage trips on the go.
                  </p>
                  
                  <div className="flex flex-col gap-3">
                    <motion.button 
                       whileHover={{ y: -4, backgroundColor: "#ffffff", color: "#000000" }}
                       whileTap={{ scale: 0.96 }}
                       className="h-14 px-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-[14px] flex items-center justify-center gap-3 transition-colors backdrop-blur-md"
                    >
                      <Download className="w-5 h-5" />
                      App Store
                    </motion.button>
                    <motion.button 
                       whileHover={{ y: -4, backgroundColor: "#ffffff", color: "#000000" }}
                       whileTap={{ scale: 0.96 }}
                       className="h-14 px-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-[14px] flex items-center justify-center gap-3 transition-colors backdrop-blur-md"
                    >
                      <QrCode className="w-5 h-5" />
                      Google Play
                    </motion.button>
                  </div>
               </div>
            </motion.div>
            
          </div>
        </div>
      </motion.div>
    </section>
  );
}
