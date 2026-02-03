"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Success Particle Component
const SuccessParticle = ({ delay = 0 }) => (
  <motion.div
    initial={{ y: "100%", opacity: 0, scale: 0 }}
    animate={{ 
      y: "-100%", 
      opacity: [0, 0.8, 0], 
      scale: [0, 1.5, 0.5],
      x: ["0%", (Math.random() - 0.5) * 100 + "%"] 
    }}
    transition={{ 
      duration: Math.random() * 5 + 5, 
      repeat: Infinity, 
      delay,
      ease: "linear" 
    }}
    className="absolute bottom-0 w-1 h-1 bg-blue-400 rounded-full blur-[1px]"
  />
);

export default function FounderStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacityText = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative z-20 bg-[#0a0a0a] py-40 px-6 md:px-12 overflow-hidden" 
      id="founder"
    >
      {/* --- VICTORY BACKGROUND ANIMATION --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Success Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <SuccessParticle key={i} delay={i * 0.5} />
        ))}

        {/* Shimmering Growth Bars (Victory Symbol) */}
        <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20 flex items-end justify-end gap-4 px-10">
           {[60, 80, 40, 100, 70].map((h, i) => (
             <motion.div 
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ duration: 2, delay: i * 0.2, ease: "circOut" }}
                className="w-8 bg-gradient-to-t from-blue-600/0 via-blue-500/50 to-purple-500 rounded-t-full blur-sm"
             />
           ))}
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none select-none">
        <h2 className="text-[20vw] font-black text-white/[0.03] whitespace-nowrap leading-none tracking-tighter italic">
          UNSTOPPABLE GROWTH UNSTOPPABLE GROWTH
        </h2>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Visual Side */}
          <motion.div 
            style={{ y: yImage }}
            className="relative group"
          >
            {/* Victory Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[3rem] blur-xl opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl bg-[#111]">
              <img 
                src="/23.png" // Your Full Color Image
                alt="Saikiran Ambuthoti"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                onError={(e) => e.currentTarget.src = "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"}
              />

              {/* Victory Shimmer Effect */}
              <motion.div 
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-40" />
              
              <div className="absolute bottom-10 left-10 p-6 glass rounded-2xl border border-white/10 backdrop-blur-xl">
                 <p className="text-blue-400 font-mono text-[10px] uppercase tracking-widest mb-1">Founder & Chairman</p>
                 <h4 className="text-white font-bold text-xl tracking-tight">Saikiran Ambuthoti</h4>
              </div>
            </div>
          </motion.div>

          {/* Narrative Side */}
          <motion.div style={{ opacity: opacityText }} className="space-y-8">
            <div className="space-y-4">
              <span className="text-blue-500 font-mono text-xs uppercase tracking-[0.4em] block">The Genesis of Success</span>
              <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none">
                3 TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">POWERHOUSE.</span>
              </h2>
            </div>

            <div className="space-y-6 text-gray-300 text-lg md:text-xl font-light leading-relaxed">
              <p>
                On <span className="text-white font-bold">January 11, 2023</span>, Saikiran Ambuthoti launched Dion Digital Agency. Starting with a 3-person core, the mission was absolute: <span className="text-blue-400 font-medium">measurable results and sustainable scale.</span>
              </p>
              <p>
                Through relentless execution, we transformed into a <span className="text-white font-bold">34-member dedicated powerhouse</span>. This journey is a testament to discipline, unity, and the victory of data-backed strategy.
              </p>
            </div>

            {/* Quote Block with Victory Styling */}
            <div className="pt-12 border-t border-white/10">
               <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20 relative overflow-hidden group"
               >
                  <div className="absolute -right-4 -top-4 opacity-10">
                     <svg width="120" height="120" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                     </svg>
                  </div>
                  
                  <p className="text-2xl md:text-3xl text-white font-serif italic leading-snug relative z-10">
                    "Believe in yourself the way your future depends on it — because it does."
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="h-px w-8 bg-blue-500" />
                    <p className="text-blue-400 font-bold tracking-widest uppercase text-xs">Mission of Excellence</p>
                  </div>
               </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}