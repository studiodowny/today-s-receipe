"use client";

import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ui/aurora-background";

function ArrowRightSvg() {
  return (
    <svg width="15" height="15" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hero() {
  return (
    <AuroraBackground className="min-h-screen h-auto px-6 sm:px-10">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="relative w-full flex flex-col items-center text-center"
      >
        {/* 타이틀 */}
        <h1 className="font-indie text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] text-slate-900 dark:text-white leading-[1.05] mb-5">
          EAT
          <br />
          WHAT?
        </h1>

        {/* 설명 */}
        <p className="font-light text-base sm:text-lg text-slate-500 dark:text-neutral-400 mb-10">
          Tell us what's in your fridge.<br />AI finds the perfect recipe for today.
        </p>

        {/* 버튼 */}
        <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 backdrop-blur-md px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/25 hover:scale-[1.03] hover:border-white/45 transition-all duration-300 ease-out">
          Get Started
          <ArrowRightSvg />
        </button>
      </motion.div>
    </AuroraBackground>
  );
}
