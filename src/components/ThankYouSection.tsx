"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Flower2, RotateCcw } from "lucide-react";

interface ThankYouSectionProps {
  onReplay: () => void;
}

export default function ThankYouSection({ onReplay }: ThankYouSectionProps) {
  const prefersReduced = useReducedMotion();

  const handleReplayClick = () => {
    onReplay();
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-lg w-full flex flex-col items-center text-center">
        {/* Animated Roses & Heart Icon Badge */}
        <motion.div
          initial={prefersReduced ? false : { scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#FF378F] via-[#F5DCA6] to-[#842AA5] p-[2px] shadow-[0_0_28px_rgba(255,55,143,0.45)] mb-6 flex items-center justify-center"
        >
          <div className="w-full h-full rounded-full bg-[#32103D] flex items-center justify-center text-[#FF83B6]">
            <Flower2 className={`w-10 h-10 ${prefersReduced ? "" : "animate-bounce"}`} />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-serif text-[#FFF0E5] font-bold mb-6"
        >
          Thank You,{" "}
          <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
            Sania!
          </span>{" "}
          🌷
        </motion.h2>

        {/* Unified Plum Elevated Card with exact message */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full glass-panel-elevated p-6 sm:p-9 rounded-[30px] text-center"
        >
          <div className="space-y-4 text-base sm:text-lg text-[#FFF0E5]/95 leading-relaxed font-normal">
            <p className="font-semibold text-[#F5DCA6]">
              Your little review means a lot.
            </p>

            <p>
              I enjoyed creating this little surprise for you.
            </p>

            <p className="text-[#E8C6E3] text-sm sm:text-base font-serif italic">
              And remember, there are no right or wrong answers. I just wanted to know how you see me.
            </p>

            <div className="pt-4 border-t border-[#A83C83]/45">
              <p className="text-lg font-serif text-[#FF83B6] font-bold flex items-center justify-center gap-2">
                Hope this little surprise made you smile! ❤️
              </p>
            </div>
          </div>
        </motion.div>

        {/* Replay the Surprise Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 w-full max-w-[260px]"
        >
          <button
            type="button"
            onClick={handleReplayClick}
            className="btn-romantic-secondary group w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#FF83B6] group-hover:-rotate-90 transition-transform duration-300" />
            <span>Replay the Surprise</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
