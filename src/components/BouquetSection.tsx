"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import Image from "next/image";
import { Flower2, Sparkles, ArrowRight } from "lucide-react";
import { SURPRISE_CONFIG } from "@/config/surprise";

interface BouquetSectionProps {
  onNext: () => void;
}

export default function BouquetSection({ onNext }: BouquetSectionProps) {
  const prefersReduced = useReducedMotion();
  const [isUnwrapped, setIsUnwrapped] = useState(false);

  const handleUnwrap = () => {
    if (isUnwrapped) return;
    setIsUnwrapped(true);

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FF378F", "#FF83B6", "#F5DCA6", "#C91D77", "#842AA5"],
      disableForReducedMotion: true,
    });
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-lg w-full text-center flex flex-col items-center">
        {/* Header Badge */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Flower2 className="w-3.5 h-3.5 text-[#FF83B6]" />
            <span>Handpicked for Sania</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#FFF0E5] font-bold mb-2"
        >
          A Little{" "}
          <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
            Bouquet
          </span>{" "}
          for You
        </motion.h2>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg text-[#E8C6E3] font-serif italic mb-7"
        >
          Because I remember you love roses. 🌹
        </motion.p>

        {/* Bouquet Interactive Showcase Card */}
        <div className="relative w-full max-w-sm glass-panel-elevated p-6 sm:p-7 rounded-[30px] flex flex-col items-center justify-center">
          <div className="relative w-64 h-80 sm:w-72 sm:h-96 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!isUnwrapped ? (
                <motion.div
                  key="wrapped"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.85, rotate: -3 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full h-full rounded-[24px] overflow-hidden cursor-pointer select-none flex flex-col items-center justify-center bg-[#200B29] border-[1.5px] border-[#FF83B6]/80 shadow-[0_0_24px_rgba(255,55,143,0.3)]"
                  onClick={handleUnwrap}
                  role="button"
                  tabIndex={0}
                  aria-label="Tap to unwrap your roses"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleUnwrap();
                    }
                  }}
                >
                  <div className="relative w-full h-full opacity-35 filter blur-xs">
                    <Image
                      src={SURPRISE_CONFIG.rosesUrl}
                      alt="Roses"
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-[#200B29]/60 backdrop-blur-xs">
                    <div className="w-16 h-16 rounded-full btn-romantic-primary flex items-center justify-center text-white mb-4">
                      <Flower2 className="w-8 h-8 drop-shadow-sm" />
                    </div>
                    <span className="font-serif text-xl text-[#FFF0E5] font-bold mb-1">
                      Three Fragrant Roses
                    </span>
                    <p className="text-xs text-[#E8C6E3] max-w-[200px]">
                      A special trio tied with ribbon just for you.
                    </p>
                    <div className="mt-5 px-4 py-1.5 rounded-full bg-[#32103D]/90 text-xs font-semibold text-[#F5DCA6] shadow-sm border border-[#A83C83]">
                      Tap to unwrap 🎀
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="blooming"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.88, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, type: "spring", bounce: 0.35 }}
                  className="relative w-full h-full rounded-[24px] overflow-hidden border-[1.5px] border-[#FF83B6]/90 shadow-[0_0_28px_rgba(255,55,143,0.4)] bg-[#17071F]"
                >
                  <Image
                    src={SURPRISE_CONFIG.rosesUrl}
                    alt="Three Elegant Red Roses"
                    fill
                    className="object-cover"
                    preload={true}
                  />

                  <motion.div
                    initial={prefersReduced ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-3 right-3 bg-[#17071F]/85 backdrop-blur-md text-[#F5DCA6] px-3.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md border border-[#A83C83]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FF83B6]" />
                    <span>Real &amp; Natural</span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Button */}
          {!isUnwrapped ? (
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleUnwrap}
              className="btn-romantic-primary mt-6 h-[54px] w-full px-6 rounded-full font-semibold flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
            >
              <span>Unwrap Your Roses 🌹</span>
            </motion.button>
          ) : (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-6 flex flex-col items-center w-full"
            >
              <p className="text-xs text-[#E8C6E3] mb-3 font-serif italic">
                A trio of deep red roses, picked to brighten your day.
              </p>
              <button
                type="button"
                onClick={onNext}
                className="btn-romantic-primary h-[54px] w-full px-6 rounded-full font-semibold flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base active:scale-[0.98]"
              >
                <span>Continue to Next Surprise</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
