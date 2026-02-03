"use client";

import { motion } from "framer-motion";

const capabilities = [
  { 
    category: "Performance Marketing", 
    items: ["Meta Ads (FB/IG)", "Google Ads Specialist", "Scalable Paid Media", "ROI-Focused Budgeting", "Continuous Optimization", "Meta Verified Frameworks"] 
  },
  { 
    category: "D2C & Growth", 
    items: ["Funnel Engineering", "Creative Testing Frameworks", "Landing Page CRO", "Product-Market Fit", "Brand Scaling Strategy", "Retention Systems"] 
  },
  { 
    category: "Lead Gen & Tech", 
    items: ["CPL Optimization", "Lead Nurturing Systems", "AI & Machine Learning", "Search Engine Optimization", "Web & App Development", "CRM Integration"] 
  },
];

export default function Skills() {
  return (
    <section className="relative z-20 bg-[#0a0a0a] min-h-screen py-32 px-4 md:px-12 overflow-hidden" id="capabilities">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Our Growth <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Stack</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Data-backed advertising, revenue-focused sales systems, and end-to-end 
            strategies designed to scale D2C brands and lead-gen businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-white/20 hover:bg-white/10 transition-all duration-300 group"
            >
              <h3 className="text-2xl font-bold text-blue-300 mb-6 uppercase tracking-wider group-hover:text-purple-300 transition-colors">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 bg-black/40 rounded-full text-sm text-gray-300 border border-white/10 hover:border-blue-400/50 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Agency Trust Badge - Derived from your text */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl">Meta Verified Partner</span>
            <span className="text-gray-400 text-sm">Operating with platform-level best practices</span>
          </div>
          <div className="h-px w-full md:w-24 md:h-px bg-white/10" />
          <div className="text-center">
            <span className="block text-3xl font-bold text-white">31K+</span>
            <span className="text-xs text-gray-500 uppercase tracking-widest">Completed Projects</span>
          </div>
          <div className="h-px w-full md:w-24 md:h-px bg-white/10" />
          <div className="text-center">
            <span className="block text-3xl font-bold text-white">45+</span>
            <span className="text-xs text-gray-500 uppercase tracking-widest">Active Clients</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}