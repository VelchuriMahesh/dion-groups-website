"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Real Testimonials from Dion Digital Agency Data
const TESTIMONIALS = [
  {
    quote: "Working with DionDigital Marketing Group has been a game changer for our business. Their strategic approach and result-driven marketing helped us generate quality leads.",
    name: "Rahul Mehta",
    role: "Textile Industry",
    initials: "RM",
  },
  {
    quote: "DionDigital understands marketing like no other. From planning to execution, everything was professional. We saw noticeable growth in traffic and brand visibility.",
    name: "Ankit Reddy",
    role: "Apparel Industry",
    initials: "AR",
  },
  {
    quote: "Their revenue-focused sales systems and data-backed advertising helped us scale from zero to sustainable volume. Highly recommended for D2C brands.",
    name: "S. Ambuthoti",
    role: "E-commerce Founder",
    initials: "SA",
  },
  {
    quote: "The team at DionGroups operates with platform-level best practices. As a Meta Verified Partner, their scaling strategy is truly future-proof.",
    name: "Vikram Singh",
    role: "Real Estate Brand",
    initials: "VS",
  },
];

export default function Testimonials() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", role: "", quote: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulating API call
    setTimeout(() => {
      setSubmitStatus("success");
      setFormState({ name: "", role: "", quote: "" });
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitStatus("idle");
      }, 2000);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section className="relative z-20 bg-[#0a0a0a] py-32 overflow-hidden" id="testimonials">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
         <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

       <div className="container mx-auto px-6 mb-16 text-center relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="text-yellow-400 text-2xl">★★★★★</span>
                    <span className="text-white font-bold text-lg">4.9/5 (145+ Reviews)</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                    Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Success</span>
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                    We work with brands that aim for measurable results, profitability, and sustainable scale. 
                    Hear from the businesses we've helped grow.
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsModalOpen(true)}
                  className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all text-sm font-bold backdrop-blur-md"
                >
                  Share Your Experience
                </motion.button>
            </motion.div>
       </div>

      <div className="relative w-full overflow-hidden">
         {/* Fade Edges */}
         <div className="absolute top-0 left-0 w-32 h-full z-20 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
         <div className="absolute top-0 right-0 w-32 h-full z-20 bg-gradient-to-l from-[#0a0a0a] to-transparent" />

        <div className="flex w-max">
          <motion.div
            className="flex gap-8 px-4"
            animate={{ x: "-50%" }}
            transition={{
              duration: 40,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, index) => (
              <div
                key={index}
                className="w-[350px] md:w-[450px] p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm shrink-0 flex flex-col justify-between"
              >
                 <p className="text-gray-300 italic text-lg leading-relaxed mb-8">
                    "{item.quote}"
                 </p>
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {item.initials}
                    </div>
                    <div>
                        <h4 className="text-white font-bold">{item.name}</h4>
                        <p className="text-sm text-blue-400">{item.role}</p>
                    </div>
                 </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto py-10">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#121212] border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-white mb-2">Submit Review</h3>
              <p className="text-gray-400 mb-8">Help us celebrate our partnership and growth journey.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                  <input
                    type="text" required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Industry / Brand</label>
                  <input
                    type="text" required
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                  <textarea
                    required rows={4}
                    value={formState.quote}
                    onChange={(e) => setFormState({ ...formState, quote: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell us about your results..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(false)}
                        className="flex-1 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:opacity-90 transition-all disabled:opacity-50"
                    >
                         {isSubmitting ? "Processing..." : submitStatus === "success" ? "Received!" : "Submit Review"}
                    </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}