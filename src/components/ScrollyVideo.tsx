"use client";

import { useScroll, useSpring, useMotionValueEvent, MotionValue } from "framer-motion";
import { useRef, ReactNode, useState, useEffect } from "react";

interface ScrollyVideoProps {
  src: string;
  children?: (progress: MotionValue<number>) => ReactNode;
}

export default function ScrollyVideo({ src, children }: ScrollyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // SPEED & SMOOTHNESS: Increased stiffness to 1000 and damping to 100 
  // This makes the value follow the scroll wheel much more tightly.
  const springScroll = useSpring(scrollYProgress, {
    damping: 100,
    stiffness: 1000,
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      video.pause();
      video.currentTime = 0;
      setIsReady(true);
    };

    video.addEventListener("loadedmetadata", handleLoaded);
    if (video.readyState >= 2) handleLoaded();

    return () => video.removeEventListener("loadedmetadata", handleLoaded);
  }, [src]);

  // USE EFFECTIVE SEEKING
  useMotionValueEvent(springScroll, "change", (latest) => {
    const video = videoRef.current;
    if (video && video.duration && isReady) {
      // Manual calculation to ensure we aren't seeking faster than the video can handle
      const time = latest * video.duration;
      video.currentTime = time;
    }
  });

  return (
    <div ref={containerRef} className="relative h-[250vh] bg-[#0a0a0a]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={src}
          className="h-full w-full object-cover will-change-transform"
          muted
          playsInline
          preload="auto"
          style={{ pointerEvents: 'none' }}
        />
        {isReady && children && children(springScroll)}
      </div>
    </div>
  );
}