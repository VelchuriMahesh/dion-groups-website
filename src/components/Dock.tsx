"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

// --- DION ELITE ICONSET (Zero White) ---
const Icons = {
  Home: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#blue-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  Scaling: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#amber-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
  ),
  Trust: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#blue-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  ),
  Strategy: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#lime-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  ),
  Stack: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#blue-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6" y2="6"/><line x1="6" y1="18" x2="6" y2="18"/></svg>
  ),
  Evolution: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#lime-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  ROI: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#amber-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
};

const DOCK_ITEMS = [
  { id: "home", icon: Icons.Home, label: "Intelligence", href: "#home", color: "from-blue-400 to-purple-600" },
  { id: "projects", icon: Icons.Scaling, label: "Scaling", href: "#projects", color: "from-amber-400 to-red-600" },
  { id: "testimonials", icon: Icons.Trust, label: "Success", href: "#testimonials", color: "from-blue-400 to-purple-600" },
  { id: "blog", icon: Icons.Strategy, label: "Strategy", href: "#blog", color: "from-lime-400 to-teal-600" },
  { id: "skills", icon: Icons.Stack, label: "Growth Stack", href: "#skills", color: "from-blue-400 to-purple-600" },
  { id: "journey", icon: Icons.Evolution, label: "Evolution", href: "#journey", color: "from-lime-400 to-teal-600" },
  { id: "contact", icon: Icons.ROI, label: "Book ROI Audit", href: "#contact", color: "from-amber-400 to-red-600" },
];

export default function Dock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-4">
      {/* SVG Gradients for Icons */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="blue-purple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="amber-red" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
          <linearGradient id="lime-teal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-20 items-end gap-3 rounded-[2.5rem] border border-white/10 bg-black/40 px-6 pb-4 backdrop-blur-2xl glass-premium shadow-2xl"
      >
        {DOCK_ITEMS.map((item) => (
          <DockIcon key={item.id} mouseX={mouseX} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

function DockIcon({ mouseX, item }: { mouseX: MotionValue; item: (typeof DOCK_ITEMS)[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // --- MAC OS ZOOM PHYSICS ---
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [50, 100, 50]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 15 });

  // --- MAGNETIC TILT ---
  const rotateSync = useTransform(distance, [-100, 0, 100], [-25, 0, 25]);
  const rotate = useSpring(rotateSync, { stiffness: 300, damping: 20 });

  return (
    <Link href={item.href} className="relative">
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -15, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl glass-premium border border-white/10 whitespace-nowrap pointer-events-none"
          >
            <span className={`text-[10px] font-black uppercase tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r ${item.color}`}>
              {item.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        ref={ref}
        style={{ width, rotate }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileTap={{ scale: 0.9, y: 5 }}
        className="aspect-square rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center relative overflow-hidden group transition-colors hover:border-white/20"
      >
        {/* Animated Background Aura */}
        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
        
        <item.icon />

        {/* Active Dot indicator (Bottom) */}
        <div className={`absolute bottom-1 w-1 h-1 rounded-full bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
      </motion.div>
    </Link>
  );
}