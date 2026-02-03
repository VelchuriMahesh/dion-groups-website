"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function ROICalculator() {
  const [spend, setSpend] = useState(100000); // Monthly Ad Spend
  const [roas, setRoas] = useState(2.5);      // Current ROAS

  // Calculation Logic
  const currentRevenue = spend * roas;
  
  // DionGroups Projection Logic (Assuming a 40% - 60% lift in ROAS performance)
  const dionTargetRoas = roas < 3 ? 4.2 : roas * 1.5;
  const projectedRevenue = spend * dionTargetRoas;
  const revenueLift = projectedRevenue - currentRevenue;

  return (
    <section className="relative z-20 bg-[#0a0a0a] py-32 px-6 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono text-xs uppercase tracking-[0.4em] mb-4 block"
          >
            Revenue Forecaster
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
            PROJECT YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">SCALE.</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Input your current metrics to see how DionGroups' performance frameworks can engineer your next revenue breakthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Controls Side */}
          <div className="space-y-12 p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl">
            {/* Monthly Spend Slider */}
            <div>
              <div className="flex justify-between mb-6">
                <label className="text-gray-400 font-bold uppercase text-xs tracking-widest">Monthly Ad Spend</label>
                <span className="text-white font-mono text-xl">₹{spend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="50000" 
                max="5000000" 
                step="50000"
                value={spend}
                onChange={(e) => setSpend(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between mt-2 text-[10px] text-gray-600 font-mono">
                <span>50K</span>
                <span>50L+</span>
              </div>
            </div>

            {/* Current ROAS Slider */}
            <div>
              <div className="flex justify-between mb-6">
                <label className="text-gray-400 font-bold uppercase text-xs tracking-widest">Current ROAS</label>
                <span className="text-white font-mono text-xl">{roas.toFixed(1)}x</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="10" 
                step="0.1"
                value={roas}
                onChange={(e) => setRoas(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="flex justify-between mt-2 text-[10px] text-gray-600 font-mono">
                <span>0.5x</span>
                <span>10.0x</span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5">
              <p className="text-gray-500 text-xs italic">
                *Projections are based on DionGroups' average portfolio performance across D2C and Lead-Gen sectors.
              </p>
            </div>
          </div>

          {/* Results Side */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#0d0d0d] rounded-[2.5rem] p-12 border border-white/10">
              <div className="mb-10">
                <span className="text-blue-400 font-mono text-[10px] uppercase tracking-widest block mb-2">Estimated Monthly Lift</span>
                <motion.h3 
                  key={revenueLift}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-7xl font-black text-white tracking-tighter"
                >
                  ₹{Math.round(revenueLift).toLocaleString()}
                </motion.h3>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center p-6 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-gray-400 text-sm">Target ROAS</span>
                  <span className="text-green-400 font-bold text-xl">{dionTargetRoas.toFixed(1)}x</span>
                </div>
                
                <div className="flex justify-between items-center p-6 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-gray-400 text-sm">Additional Annual Revenue</span>
                  <span className="text-blue-400 font-bold text-xl">₹{Math.round(revenueLift * 12).toLocaleString()}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-10 py-6 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-blue-600 hover:text-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]"
              >
                Secure This Growth
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}