"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

interface MatureMessageSectionProps {
  onNext: () => void;
}

export default function MatureMessageSection({ onNext }: MatureMessageSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-lg w-full flex flex-col items-center text-center">
        {/* Header Badge */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#F5DCA6]" />
            <span>A Thoughtful Note</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        {/* Section Heading */}
        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#FFF0E5] font-bold mb-6"
        >
          Something I Want You{" "}
          <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
            to Know
          </span>{" "}
          💜
        </motion.h2>

        {/* Standalone Letter Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full glass-panel-elevated p-6 sm:p-9 rounded-[30px] text-center flex flex-col items-center overflow-hidden"
        >
          <div className="w-12 h-12 rounded-full bg-[#200B29] border border-[#A83C83] flex items-center justify-center text-[#FF378F] mb-5 shadow-[0_0_18px_rgba(255,55,143,0.3)]">
            <Heart className="w-6 h-6 fill-current" />
          </div>

          {/* Exact Specified Mature Message */}
          <div className="space-y-4 text-xs sm:text-sm md:text-base text-[#FFF0E5]/95 leading-relaxed font-normal text-left sm:text-center max-w-md">
            <p>
              I know you have dreams, responsibilities and sometimes a lot of thoughts about your future.
            </p>

            <p>
              I hope you never feel that you have to figure everything out at once. Take your time, trust your journey and don&apos;t be too hard on yourself.
            </p>

            <p>
              I genuinely enjoy talking to you, listening to your thoughts and getting to know the person you are.
            </p>

            <p>
              I don&apos;t believe people need to rush anything to make a connection meaningful. Sometimes, the best things grow naturally with time.
            </p>

            <p className="font-serif italic text-base sm:text-lg text-[#F5DCA6]">
              I&apos;m happy that we crossed paths. Keep smiling, keep growing and never stop believing in yourself.
            </p>
          </div>

          {/* Small Personal Promise at Bottom */}
          <div className="mt-7 pt-5 border-t border-[#A83C83]/45 w-full flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#200B29]/90 text-[11px] font-semibold text-[#F5DCA6] border border-[#A83C83] mb-2.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF83B6]" />
              <span>A Personal Belief</span>
            </div>
            <p className="text-xs sm:text-sm text-[#E8C6E3] font-serif leading-relaxed italic max-w-sm">
              &ldquo;One thing I believe in: Good connections are built with honesty, respect, patience and understanding — not expectations or pressure.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Continuation Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 w-full max-w-[342px]"
        >
          <button
            type="button"
            onClick={onNext}
            className="btn-romantic-primary group h-[56px] w-full inline-flex items-center justify-center gap-2 px-7 text-sm sm:text-base font-semibold rounded-full active:scale-[0.98] cursor-pointer"
          >
            <span>Play the Surprise Game</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
