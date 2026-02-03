"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const clientLogos = [
  { label: "diongroups" },
  { label: "diongroups" },
  { label: "diongroups" },
  { label: "diongroups" },
  { label: "diongroups" },
  { label: "diongroups" },
];

const StatCounter = ({ value, label, suffix = "" }: { value: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div 
      ref={ref} 
      whileHover={{ y: -10, scale: 1.02 }}
      className="text-center p-10 glass-premium rounded-[2.5rem] relative overflow-hidden group transition-all duration-500"
    >
      {/* Liquid Hover Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <motion.h3 className="text-6xl md:text-8xl font-black text-white mb-2 tracking-tighter leading-none">
        {count}{suffix}
      </motion.h3>
      <p className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.4em] mt-4">{label}</p>
    </motion.div>
  );
};

const ProgressLine = ({ label, percentage }: { label: string, percentage: number }) => {
  return (
    <div className="mb-10 group">
      <div className="flex justify-between mb-4">
        <span className="text-white font-black tracking-widest uppercase text-xs group-hover:text-accent-blue transition-colors">{label}</span>
        <span className="text-accent-blue font-mono text-xs">{percentage}%</span>
      </div>
      <div className="h-[3px] w-full bg-white/5 overflow-hidden rounded-full">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 2, ease: "circOut" }}
          className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-blue bg-[length:200%_100%] animate-shimmer"
        />
      </div>
    </div>
  );
};

export default function Connections() {
  return (
    <section className="relative z-20 bg-background py-40 overflow-hidden" id="connections">
      
      {/* Advanced Liquid Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/10 rounded-full blur-[120px] ambient-glow" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[100px] ambient-glow" />
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Cinematic Header Section */}
        <div className="mb-40">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1, ease: "circOut" }}
            >
              <h2 className="text-6xl md:text-[10rem] font-black text-white tracking-tighter leading-[0.85] mb-6">
                WORKED WITH<br />
                <span className="text-reveal-gradient">LARGEST BRANDS.</span>
              </h2>
            </motion.div>
            <div className="w-full lg:w-auto">
              <StatCounter value={45} label="Active Global Clients" suffix="+" />
            </div>
          </div>

          {/* Kinetic Marquee (Italic Outlined Typography) */}
          <div className="relative w-full overflow-hidden py-16 mt-20 border-y border-white/5">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="flex gap-24 items-center w-max"
            >
              {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, i) => (
                <div 
                  key={i} 
                  className="text-6xl md:text-9xl font-black italic select-none transition-all duration-500 text-transparent hover:text-white/5"
                  style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
                >
                  {logo.label}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Strategic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-accent-blue font-mono text-[10px] uppercase tracking-[0.5em] mb-8">Performance Metrics</h4>
            <p className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-16 tracking-tighter">
              WE ENGINEER THE <span className="italic text-gray-600 underline decoration-accent-blue decoration-2 underline-offset-8">UNFAIR ADVANTAGE.</span>
            </p>
            
            <div className="max-w-xl">
              <ProgressLine label="Creative Development" percentage={88} />
              <ProgressLine label="Revenue Infrastructure" percentage={95} />
              <ProgressLine label="D2C Performance scaling" percentage={80} />
            </div>
          </motion.div>

          {/* Visual Stat Bento Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <StatCounter value={360} label="Global Customers" suffix="K" />
            <StatCounter value={98} label="Success Retention" suffix="%" />
            <StatCounter value={874} label="Completed Projects" suffix="+" />
            <div className="p-1 glass-premium rounded-[2.5rem] bg-gradient-to-br from-accent-blue/20 to-accent-purple/20">
               <div className="bg-background w-full h-full rounded-[2.4rem] p-10 flex flex-col justify-center items-center text-center">
                  <p className="text-white font-black text-5xl mb-2 italic tracking-tighter">ELITE</p>
                  <p className="text-gray-500 font-mono text-[9px] uppercase tracking-widest">Growth Standard</p>
               </div>
            </div>
          </div>
        </div>

        {/* Contextual Footer Info */}
        <div className="mt-40 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="group">
              <p className="text-accent-blue font-mono text-[10px] uppercase tracking-[0.5em] mb-6 group-hover:translate-x-2 transition-transform">HQ / BENGALURU</p>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xs font-light">
                150, 1, Infantry Rd, Vasanth Nagar,<br /> 
                <span className="text-white font-medium">Karnataka 560001, India</span>
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-6 w-full md:w-auto">
               <p className="text-gray-500 font-mono text-right text-[10px] uppercase tracking-widest">Meta Verified Agency Partner</p>
               <motion.button
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="btn-liquid px-12 py-6 rounded-full bg-white text-black font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-accent-blue hover:text-white transition-all duration-500"
               >
                 Explore Global Case Studies
               </motion.button>
            </div>
        </div>
      </div>
    </section>
  );
}