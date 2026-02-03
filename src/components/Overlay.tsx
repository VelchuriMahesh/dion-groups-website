"use client";

import { useTransform, motion, MotionValue } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  
  // --- ANIMATION SETTINGS ---
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const x1 = useTransform(scrollYProgress, [0, 0.2], [60, 0]); 

  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.55, 0.6], [0, 1, 1, 0]);
  const x2 = useTransform(scrollYProgress, [0.25, 0.45], [-60, 0]);

  const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 0.85, 1], [0, 1, 1, 0]);
  const x3 = useTransform(scrollYProgress, [0.6, 0.9], [60, 0]);

  const brandName = "DionGroups";

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden font-sans">
      
      {/* SECTION 1 — ROYAL INTRO (Center-Right Aligned) */}
      <motion.div
        style={{ opacity: opacity1, x: x1 }}
        className="absolute inset-0 flex items-center justify-end p-8 md:p-24 lg:p-40 text-right"
      >
        <div className="max-w-4xl">
          <div className="flex justify-end mb-4 flex-wrap gap-x-1">
            {brandName.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.5, filter: "blur(15px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ delay: i * 0.08, duration: 1.2, ease: "easeOut" }}
                className="text-7xl md:text-9xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-[#FFD700] via-[#FDB931] to-[#B8860B] drop-shadow-[0_0_30px_rgba(253,185,49,0.2)]"
              >
                {char}
              </motion.span>
            ))}
          </div>
          
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 1, duration: 1.5 }}
          >
             <div className="h-[1px] w-40 bg-gradient-to-l from-[#FFD700] to-transparent ml-auto mb-6" />
             <p className="text-lg md:text-2xl font-light text-amber-200/60 uppercase tracking-[0.6em] leading-tight">
                The Sovereign <br /> 
                <span className="font-bold text-[#FDB931] tracking-[0.2em]">Standard</span>
             </p>
          </motion.div>
        </div>
      </motion.div>

      {/* SECTION 2 — THE EMPIRE (Left Aligned - Imperial Blue/Silver) */}
      <motion.div
        style={{ opacity: opacity2, x: x2 }}
        className="absolute inset-0 flex items-center justify-start p-8 md:p-24 lg:p-40 text-left"
      >
        <div className="max-w-4xl border-l-[1px] border-indigo-500/40 pl-10 md:pl-16">
          <span className="text-indigo-400 font-semibold text-xs uppercase tracking-[0.8em] mb-8 block">Dominion Infrastructure</span>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter">
            <span className="text-slate-400">SCALING</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-indigo-300">
              MODERN EMPIRES
            </span> <br />
            <span className="text-indigo-950 font-outline-2">GLOABALLY</span>
          </h2>
        </div>
      </motion.div>

      {/* SECTION 3 — THE LEGACY (Center-Right Aligned - Emerald/Gold) */}
      <motion.div
        style={{ opacity: opacity3, x: x3 }}
        className="absolute inset-0 flex items-center justify-end p-8 md:p-24 lg:p-40 text-right"
      >
        <div className="max-w-5xl">
          <motion.span 
             initial={{ letterSpacing: "0.2em" }}
             whileInView={{ letterSpacing: "0.8em" }}
             className="text-emerald-500/80 font-bold text-xs uppercase mb-10 block pr-2"
          >
             Sovereign Results
          </motion.span>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tighter">
            {/* Replaced White with Platinum/Silver gradient */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500">PRECISION</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 drop-shadow-[0_0_20px_rgba(52,211,153,0.2)]">
              REVENUE SYSTEMS
            </span> <br />
            <span className="text-emerald-900/40 italic">FOR THE ELITE</span>
          </h2>
          
          <div className="mt-8 flex justify-end">
            <div className="h-[1px] w-64 bg-gradient-to-l from-emerald-500 via-emerald-800 to-transparent" />
          </div>
        </div>
      </motion.div>

    </div>
  );
}