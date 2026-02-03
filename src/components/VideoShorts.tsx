"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Real Public Vertical Videos for Agency Context
const caseStudies = [
  {
    id: 1,
    client: "Rahul Mehta",
    industry: "Textile & Apparel",
    stat: "+340% ROAS",
    // Vertical Marketing/Growth Video
    video: "https://assets.mixkit.co/videos/preview/mixkit-working-at-a-digital-marketing-agency-9134-large.mp4",
    thumbnail: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-blue-600 to-cyan-500"
  },
  {
    id: 2,
    client: "Ankit Reddy",
    industry: "E-commerce Brand",
    stat: "4.2x Revenue",
    // Vertical Product/E-com Video
    video: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-showing-off-a-new-collection-34446-large.mp4",
    thumbnail: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-purple-600 to-pink-500"
  },
  {
    id: 3,
    client: "Vikram Singh",
    industry: "Real Estate",
    stat: "850+ Leads",
    // Vertical Architecture/Lead Gen Video
    video: "https://assets.mixkit.co/videos/preview/mixkit-modern-architecture-with-glass-walls-and-sunlight-34433-large.mp4",
    thumbnail: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-orange-600 to-red-500"
  },
  {
    id: 4,
    client: "S. Ambuthoti",
    industry: "D2C Health",
    stat: "Scale to 1Cr+",
    // Vertical Business/Data Video
    video: "https://assets.mixkit.co/videos/preview/mixkit-businessman-checking-data-on-a-tablet-31652-large.mp4",
    thumbnail: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "from-green-600 to-emerald-500"
  }
];

export default function VideoShorts() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const activeVideo = caseStudies.find(v => v.id === selectedId);

  return (
    <section className="relative z-20 bg-[#0a0a0a] py-32 px-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <span className="text-blue-500 font-mono text-xs uppercase tracking-[0.4em] mb-4 block">Proof in Motion</span>
            <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
              DION <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">SHORTS.</span>
            </h2>
          </motion.div>
          <p className="text-gray-500 max-w-sm text-right font-light leading-relaxed">
            Witness the exact moment these brands broke through their growth ceilings. Tap to watch the transformation.
          </p>
        </div>

        {/* Grid of Vertical Shorts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              whileHover={{ y: -12, scale: 1.02 }}
              onClick={() => setSelectedId(study.id)}
              className="relative aspect-[9/16] rounded-[2rem] overflow-hidden cursor-pointer group border border-white/10 shadow-2xl"
            >
              <img 
                src={study.thumbnail} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={study.client}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
              
              {/* Floating Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.2 }}
                  className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/30 group-hover:bg-blue-600 group-hover:border-blue-400 transition-all duration-300"
                >
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="ml-1"><path d="M8 5v14l11-7z"/></svg>
                </motion.div>
              </div>

              {/* Stats & Info */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${study.color} text-[10px] font-black text-white uppercase tracking-widest mb-3 shadow-xl`}>
                   {study.stat}
                </div>
                <h4 className="text-white font-bold text-2xl leading-tight mb-1">{study.client}</h4>
                <p className="text-gray-400 text-sm font-mono">{study.industry}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modern Vertical Video Modal */}
      <AnimatePresence>
        {selectedId && activeVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
            />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 100 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 100 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-[450px] aspect-[9/16] bg-[#000] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.3)] border border-white/10"
            >
               {/* Close UI */}
               <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 z-50 w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl flex items-center justify-center text-white border border-white/10 hover:bg-white hover:text-black transition-all"
               >
                 ✕
               </button>

               {/* Video Player */}
               <video 
                src={activeVideo.video}
                autoPlay
                controls={false}
                loop
                playsInline
                className="w-full h-full object-cover"
               />

               {/* Progress Bar (Visual Only) */}
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 15, ease: "linear", repeat: Infinity }}
                className="absolute top-0 left-0 h-1 bg-blue-500 z-50"
               />

               {/* Video Context Overlay */}
               <div className="absolute bottom-0 left-0 w-full p-10 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-black text-white text-xl shadow-2xl">
                      {activeVideo.client.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-2xl">{activeVideo.client}</h3>
                      <p className="text-blue-400 font-mono text-xs uppercase tracking-widest">{activeVideo.industry}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-1 p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                       <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-1">Scale Achieved</p>
                       <p className="text-white text-2xl font-black">{activeVideo.stat}</p>
                    </div>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}