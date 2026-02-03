"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";

const teamMembers = [
  { name: "Honalu K G", role: "Co-Founder & Finance Management", image: "/i1.png" },
  { name: "L Mokshagna Reddy", role: "CEO & Company Affairs", image: "/i2.png" },
  { name: "M.Varun Teja", role: "Head of Agency Management Operations", image: "/i3.png" },
  { name: "M Dhanush", role: "Chief Technical Operations", image: "/i4.png" },
  { name: "Papasani Ganesh", role: "Logistics Partner", image: "/i5.png" },
  { name: "Harsha Vardhan M", role: "Head of Manufacturing Unit", image: "/i6.png" },
  { name: "Naresh", role: "Management Affairs", image: "/i7.png" },
  { name: "C Venkata Vishnu", role: "Social Media Management & Content Creation", image: "/i8.png" },
  { name: "Vishnu Vardhan", role: "Team Lead", image: "/i9.png" },
  { name: "Manohar Kota", role: "Team Lead Operations", image: "/i10.png" },
  { name: "Raman Kumar", role: "Founder - Iscalify", image: "/i11.png" },
  { name: "Aniket sharma", role: "Founder - Uniquo", image: "/i12.png" },
  { name: "Santhosh Kumar", role: "Ithink Logistics", image: "/11.png" },
  { name: "Vartha Venu", role: "Warehouse Management", image: "/i13.png" },
  { name: "Saujash Malik", role: "Founder - Wings", image: "/15.png" },
  { name: "Kodali Shiva Durga", role: "Content & Team Management", image: "/16.png" },
  { name: "Uday Kiran", role: "Management", image: "/17.png" },
  { name: "Riya", role: "F-ship Manager", image: "/18.png" },
  { name: "Harshitha Maheshwari", role: "Wings - Manager", image: "/19.png" },
  { name: "Praveen", role: "Chief Management", image: "/20.png" },
  { name: "Satwik", role: "Social Media", image: "/21.png" },
  { name: "Srimaan", role: "UGC & Social Media", image: "/22.png" },
];

const TeamMember = ({ member, index }: { member: typeof teamMembers[0], index: number }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Smooth Parallax: Subtler movement for smaller frames
  const yTranslate = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? -40 : 40]);
  const springY = useSpring(yTranslate, { stiffness: 80, damping: 25 });

  return (
    <motion.div
      ref={cardRef}
      style={{ y: springY }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full ${index % 2 === 0 ? "mt-0" : "mt-12"} mb-12 group`}
    >
      {/* Background Kinetic Typography - INCREASED VISIBILITY */}
      <motion.div 
        animate={{ 
          x: isHovered ? 15 : 0,
          opacity: isHovered ? 0.25 : 0.1, // Brightened opacity
          scale: isHovered ? 1.1 : 1
        }}
        className="absolute -top-6 -right-4 text-6xl font-black text-white/40 pointer-events-none select-none z-0 whitespace-nowrap italic tracking-tighter"
      >
        {member.name.split(" ")[0]}
      </motion.div>

      <div className="relative aspect-[3/4.2] overflow-hidden rounded-2xl bg-[#111] z-10 border border-white/5 shadow-2xl">
        
        {/* Clip-Path Inner Frame */}
        <motion.div
          animate={{
            clipPath: isHovered 
              ? "inset(4% 4% 4% 4% rounded 1.5rem)" 
              : "inset(0% 0% 0% 0% rounded 1.5rem)"
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-20 border border-white/30 pointer-events-none"
        />

        {/* Full Color Image */}
        <motion.img
          src={member.image}
          alt={member.name}
          animate={{ 
            scale: isHovered ? 1.15 : 1,
            filter: isHovered ? "brightness(1.1) contrast(1.1)" : "brightness(0.9)"
          }}
          transition={{ duration: 0.7 }}
          className="h-full w-full object-cover"
          onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/500x700?text=Leader")}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/10 to-transparent z-10 opacity-80" />

        {/* Info Block */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 z-30">
          <motion.div
            animate={{ y: isHovered ? 0 : 15, opacity: isHovered ? 1 : 0.9 }}
          >
            <h3 className="text-xl font-bold text-white leading-tight mb-1">
              {member.name}
            </h3>
            <div className="h-[2px] w-8 bg-blue-500 mb-2 group-hover:w-full transition-all duration-500" />
            <p className="text-gray-400 font-mono text-[9px] uppercase tracking-[0.2em] leading-relaxed">
              {member.role}
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Team() {
  return (
    <section className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 overflow-hidden" id="team">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#3b82f615_0%,transparent_50%)]" />
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,#a855f715_0%,transparent_50%)]" />
      </div>

      <div className="max-w-[1500px] mx-auto relative z-10">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">
              DION<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">ELITE.</span>
            </h2>
          </motion.div>
          <p className="text-gray-500 text-lg max-w-sm text-right font-light leading-relaxed border-r-2 border-blue-600 pr-6">
            A collective of 22 specialized leaders engineered for performance and sustainable scale.
          </p>
        </div>

        {/* Optimized 5-Column Grid (Frames are smaller and more structured) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-0">
          {teamMembers.map((member, idx) => (
            <TeamMember key={idx} member={member} index={idx} />
          ))}
        </div>

        {/* Bottom Trust Line */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-10 border-t border-white/10 flex flex-wrap justify-center gap-12"
        >
          {["Strategy", "Scale", "Innovation", "Execution"].map((text) => (
            <span key={text} className="text-white/20 font-black text-4xl md:text-6xl uppercase tracking-tighter hover:text-blue-500/40 transition-colors cursor-default">
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}