"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SignatureSketch from "@/components/SignatureSketch";


export default function Home() {
  const [timeString, setTimeString] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Live Clock Updater
  useEffect(() => {
    setIsLoaded(true);
    const updateTime = () => {
      const now = new Date();
      // Format time: HH:MM:SS AM/PM
      const formatted = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTimeString(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Spring animation configs
  const springTransition = {
    type: "spring" as const,
    stiffness: 90,
    damping: 15,
  };


  const textFadeTransition = {
    duration: 0.8,
    ease: [0.16, 1, 0.3, 1] as const, // Custom ease-out
  };


  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#FFD400] text-[#1F1F1F]">
      {/* Animated Tactile Paper Grain Overlay */}
      <div className="grain-overlay" />

      {/* Signature sketch canvas */}
      <SignatureSketch />

      {/* Grid Layout Container */}
      <div className="grid-container relative z-10 select-none">
        
        {/* TOP-LEFT: Wordmark / Logo */}
        <div className="grid-item col-span-4 row-span-2 flex items-start justify-start">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-start justify-start"
          >
            <Image 
              src="/logo.png" 
              alt="Bozzit Studio" 
              width={240}
              height={180}
              priority
              className="h-16 w-auto object-contain" 
            />
          </motion.div>

        </div>

        {/* TOP-RIGHT: Live Clock & Build Status */}
        <div className="grid-item col-span-4 col-start-9 row-span-2 flex items-start justify-end">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col items-end text-right font-mono text-[9.5px] tracking-[0.18em] uppercase opacity-55"
          >
            <span className="flex items-center gap-2 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1F1F1F] opacity-75 animate-pulse" />
              Currently Building
            </span>
            <span className="mt-1.5 font-bold tabular-nums">{timeString || "00:00:00 AM"}</span>
          </motion.div>
        </div>

        {/* CENTER-LEFT: Headline & Supporting Copy */}
        <div className="grid-item col-span-8 row-span-6 row-start-4 flex flex-col justify-center items-start">
          <div className="overflow-visible pr-12">
            {/* Headline shift-on-hover wrapper */}
            <motion.div
              whileHover={{ x: 3, y: -2 }}
              transition={{ type: "spring", stiffness: 250, damping: 15 }}
              className="cursor-default"
            >
              <h1 className="font-['General_Sans',sans-serif] font-black text-[12vw] md:text-[7vw] leading-[0.9] tracking-tighter uppercase select-text">
                <span className="block overflow-hidden py-1 pr-12">
                  <motion.span
                    className="block"
                    initial={{ y: "100%" }}
                    animate={isLoaded ? { y: 0 } : {}}
                    transition={{ delay: 0.6, ...springTransition }}
                  >
                    Boss it.
                  </motion.span>
                </span>
                <span className="block overflow-hidden py-1 pr-12">
                  <motion.span
                    className="block"
                    initial={{ y: "100%" }}
                    animate={isLoaded ? { y: 0 } : {}}
                    transition={{ delay: 0.9, ...springTransition }}
                  >
                    Soon.
                  </motion.span>
                </span>
              </h1>
            </motion.div>
          </div>

          {/* Supporting Copy */}
          <div className="mt-6 overflow-hidden">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={isLoaded ? { y: 0, opacity: 0.7 } : {}}
              transition={{ delay: 1.4, ...textFadeTransition }}
              className="font-['Satoshi',sans-serif] text-xs md:text-sm tracking-wider leading-relaxed max-w-md font-medium select-text opacity-70"
            >
              Bozzit is under construction — our ideas aren&apos;t.
            </motion.p>
          </div>
        </div>

        {/* BOTTOM-LEFT: Email CTA */}
        <div className="grid-item col-span-6 row-span-2 row-start-11 flex items-end justify-start">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.8, ...textFadeTransition }}
          >
            <a
              href="mailto:wearebozzit@gmail.com"
              className="group flex flex-col items-start gap-1.5 font-['Satoshi',sans-serif]"
            >
              <span className="text-[10px] font-black tracking-[0.25em] uppercase flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                Say hi
                <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                  →
                </span>
              </span>
              <span className="relative text-sm font-bold tracking-wider opacity-85 py-0.5 select-text">
                wearebozzit@gmail.com
                <span className="absolute bottom-0 left-0 w-full h-[1.2px] bg-[#1F1F1F] scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </span>
            </a>
          </motion.div>
        </div>

        {/* BOTTOM-RIGHT: Status Text */}
        <div className="grid-item col-span-6 row-span-2 row-start-11 flex items-end justify-end">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isLoaded ? { opacity: 0.4, y: 0 } : {}}
            transition={{ delay: 1.8, ...textFadeTransition }}
            className="font-['Satoshi',sans-serif] text-[9.5px] font-bold tracking-[0.12em] uppercase text-right"
          >
            Building something worth waiting for.
          </motion.div>
        </div>
      </div>
    </main>
  );
}
