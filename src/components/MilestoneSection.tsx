"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, ArrowRight, Heart, Sparkles } from "lucide-react";

interface MilestoneSectionProps {
  onNext: () => void;
}

export default function MilestoneSection({ onNext }: MilestoneSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-lg w-full flex flex-col items-center text-center">
        {/* Subtitle Badge */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Calendar className="w-3.5 h-3.5 text-[#FF83B6]" />
            <span>19 October – 19 November</span>
            <Sparkles className="w-3 h-3 text-[#F5DCA6]" />
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#FFF0E5] font-bold mb-6"
        >
          30 Days of{" "}
          <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
            Knowing You
          </span>{" "}
          ❤️
        </motion.h2>

        {/* Unified Purple-Plum Glassmorphism Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full glass-panel-elevated p-7 sm:p-9 rounded-[30px] mb-8 text-center relative overflow-hidden"
        >
          <div className="absolute -top-8 right-0 w-36 h-36 bg-[#FF378F]/16 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 left-0 w-36 h-36 bg-[#842AA5]/24 rounded-full blur-2xl pointer-events-none" />

          <div className="w-11 h-11 rounded-full bg-[#200B29] border border-[#A83C83] flex items-center justify-center text-[#FF378F] mx-auto mb-5 shadow-[0_0_16px_rgba(255,55,143,0.35)]">
            <Heart className="w-5 h-5 fill-current" />
          </div>

          <p className="relative z-10 font-serif italic text-lg sm:text-xl md:text-2xl text-[#FFF0E5] leading-relaxed">
            &ldquo;One month ago, two strangers started a conversation. And today, we have a collection of little conversations, smiles, questions and memories.&rdquo;
          </p>
        </motion.div>

        {/* Unified Primary Pill Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-[342px]"
        >
          <button
            type="button"
            onClick={onNext}
            className="btn-romantic-primary group h-[56px] w-full inline-flex items-center justify-center gap-2 px-7 text-sm sm:text-base font-semibold rounded-full active:scale-[0.98] cursor-pointer"
          >
            <span>Continue Our Journey</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
