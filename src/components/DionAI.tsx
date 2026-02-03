"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, Sparkles, ChevronRight, ShieldCheck, Target, Zap } from "lucide-react";

// --- FULLY TRAINED KNOWLEDGE ENGINE ---
const DION_KNOWLEDGE = {
  overview: "DionGroups is a performance-driven digital marketing agency built to scale D2C brands and lead-generation businesses with precision and profitability. We focus on measurable growth, turning marketing spend into predictable revenue, and we are a Meta Verified Partner.",
  philosophy: "Growth is engineered, not guessed. We treat marketing as a system, not a set of tactics. We avoid short-term hype and fake metrics, focusing only on data-backed scaling and profitability.",
  founder: "Founded on January 11, 2023, by Saikiran Ambuthoti. We started with a small budget and 3 pros; today we are a powerhouse of 34 dedicated members, including 14 specialized marketers.",
  expertise: {
    d2c: "For D2C, we focus on community building, retention, and lifetime value growth through structured funnels and post-purchase systems.",
    ads: "We specialize in ROI-focused paid media across Meta (FB/IG) and Google Ads, optimizing for ROAS, CAC, and LTV rather than vanity metrics.",
    leadgen: "Lead generation is a sales-aligned process at Dion. We ensure high-intent acquisition for Real Estate, Education, and Professional Services.",
    infra: "We build future-proof digital foundations, including Funnels, CRMs, and Automation workflows so growth doesn't break your systems."
  },
  innovation: "We integrate AI and Machine Learning for predictive insights, optimize processes to remove bottlenecks, and provide 'Disruption Shielding' to help brands adapt to market changes.",
  transformation: "As a Digital Transformation Partner, we bridge complex tech with business goals, supporting brands end-to-end from strategy to revenue-focused scaling.",
  services: {
    performance: "Performance Marketing: ROI-focused campaigns, funnel-based strategies, and continuous optimization for maximum ROI.",
    scaling: "D2C Brand Scaling: Product-market fit validation, creative testing frameworks, and conversion-optimized landing pages.",
    leads: "Lead Generation: High-quality inquiries for service-based businesses, education institutes, and real estate."
  },
  social: "We maintain a 4.9/5 average rating across 145+ reviews, known for transparent communication and measurable growth results.",
  contact: "Office: 150, 1, Infantry Rd, Bengaluru (opp. Commissioner Office). Email: Diondigital@gmail.com. Phone: 9502806740 / 7306433688."
};

export default function DionAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", content: "I am the Dion Growth AI. I've been trained on our performance frameworks. How can I help you engineer your brand's scale today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const getTrainedResponse = (userInput: string) => {
    const q = userInput.toLowerCase();

    if (q.includes("who") || q.includes("what is dion") || q.includes("overview")) return DION_KNOWLEDGE.overview;
    if (q.includes("philosophy") || q.includes("believe") || q.includes("engineered")) return DION_KNOWLEDGE.philosophy;
    if (q.includes("founder") || q.includes("saikiran") || q.includes("started") || q.includes("history")) return DION_KNOWLEDGE.founder;
    if (q.includes("d2c") || q.includes("ecommerce") || q.includes("brand")) return DION_KNOWLEDGE.expertise.d2c;
    if (q.includes("ads") || q.includes("meta") || q.includes("google") || q.includes("paid")) return DION_KNOWLEDGE.expertise.ads;
    if (q.includes("lead") || q.includes("real estate") || q.includes("education")) return DION_KNOWLEDGE.expertise.leadgen;
    if (q.includes("infra") || q.includes("crm") || q.includes("system") || q.includes("automation")) return DION_KNOWLEDGE.expertise.infra;
    if (q.includes("ai") || q.includes("innovation") || q.includes("machine learning")) return DION_KNOWLEDGE.innovation;
    if (q.includes("transformation") || q.includes("partner")) return DION_KNOWLEDGE.transformation;
    if (q.includes("service") || q.includes("offer") || q.includes("performance marketing")) return `${DION_KNOWLEDGE.services.performance} ${DION_KNOWLEDGE.services.scaling}`;
    if (q.includes("review") || q.includes("rating") || q.includes("trust") || q.includes("social proof")) return DION_KNOWLEDGE.social;
    if (q.includes("contact") || q.includes("address") || q.includes("call") || q.includes("email") || q.includes("location")) return DION_KNOWLEDGE.contact;
    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) return "Hello. I am ready to discuss our revenue-focused strategies. Ask me about our D2C scaling, Paid Ads, or our Bengaluru headquarters.";

    return "I am trained exclusively on DionGroups growth data. I can answer questions about our founder Saikiran, our Meta Partnership, or our D2C and Lead Gen frameworks. What would you like to explore?";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getTrainedResponse(userMsg);
      setMessages(prev => [...prev, { role: "ai", content: response }]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            // --- LARGE SIZE CONFIGURATION ---
            className="absolute bottom-28 right-0 w-[95vw] md:w-[500px] h-[80vh] md:h-[750px] bg-[#0d0d0d] border border-white/10 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden backdrop-blur-3xl"
          >
            {/* AI Header */}
            <div className="p-8 bg-gradient-to-br from-blue-600/30 via-transparent to-purple-600/30 border-b border-white/5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-2xl shadow-blue-500/30">
                    <Bot size={36} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-2xl tracking-tighter">Dion Intelligence</h4>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[10px] text-blue-400 font-mono uppercase tracking-[0.2em]">Growth Systems Active</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-3 rounded-full hover:bg-white/5 text-gray-500">
                  <X size={30} />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}
                >
                  <div className={`max-w-[90%] p-6 rounded-[2rem] text-[16px] leading-relaxed shadow-xl ${
                    msg.role === "ai" 
                    ? "bg-white/5 border border-white/10 text-gray-200 rounded-tl-none" 
                    : "bg-blue-600 text-white font-bold rounded-tr-none"
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 px-8 py-5 rounded-full flex gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Trained Queries */}
            <div className="px-10 py-6 flex gap-4 overflow-x-auto scrollbar-hide bg-black/40">
              {["Our Philosophy", "Lead Gen", "D2C Scaling", "Contact"].map((chip) => (
                <button 
                  key={chip}
                  onClick={() => { setInput(chip); }}
                  className="whitespace-nowrap px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-black text-gray-400 hover:text-white hover:border-blue-500 transition-all uppercase tracking-widest"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input - Large & Clean */}
            <div className="p-10 bg-[#0a0a0a] border-t border-white/5">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about our growth frameworks..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-10 py-6 text-sm text-white focus:outline-none focus:border-blue-600 transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-4 w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-500 transition-all shadow-lg"
                >
                  <Send size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Large Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 rounded-[2.5rem] bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-[0_20px_50px_rgba(37,99,235,0.4)] relative"
      >
        <div className="absolute inset-0 rounded-[2.5rem] bg-blue-500 animate-ping opacity-10" />
        {isOpen ? <X size={36} /> : <Zap size={36} fill="white" />}
      </motion.button>
    </div>
  );
}