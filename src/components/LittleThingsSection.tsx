"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Flower2, Tv, Sparkles, GraduationCap, Target, ArrowRight } from "lucide-react";

interface LittleThingsSectionProps {
  onNext: () => void;
}

const memoryCards = [
  {
    icon: Flower2,
    title: "Roses with Long Stems",
    text: "You love roses 🌹, and especially when the flower stem (dandi) is long and elegant.",
    badgeGradient: "from-[#FF378F] to-[#C91D77]",
  },
  {
    icon: Tv,
    title: "Pakistani Dramas",
    text: "Tumi Pakistani drama dekhte bhalo baso — getting lost in soulful stories and beautiful dialogues.",
    badgeGradient: "from-[#842AA5] to-[#C91D77]",
  },
  {
    icon: Sparkles,
    title: "Appreciating Little Surprises",
    text: "You genuinely appreciate small, thoughtful efforts and meaningful gestures that bring a smile.",
    badgeGradient: "from-[#FF378F] to-[#842AA5]",
  },
  {
    icon: GraduationCap,
    title: "Thoughts on Career & Graduation",
    text: "You sometimes worry about your career path and what comes after graduation.",
    badgeGradient: "from-[#C91D77] to-[#842AA5]",
  },
  {
    icon: Target,
    title: "Your Dreams & Responsibilities",
    text: "You carry heartfelt ambitions, dreams, and family responsibilities that truly matter to you.",
    badgeGradient: "from-[#FF378F] via-[#C91D77] to-[#842AA5]",
  },
];

export default function LittleThingsSection({ onNext }: LittleThingsSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-lg w-full flex flex-col items-center text-center">
        {/* Header Badge */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-[11px] font-medium tracking-[0.12em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Flower2 className="w-3.5 h-3.5 text-[#FF83B6]" />
            <span>Remembered from Our Conversations</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#FFF0E5] font-bold mb-3"
        >
          Little Things I{" "}
          <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
            Remember
          </span>{" "}
          About You 🌷
        </motion.h2>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xs sm:text-sm text-[#E8C6E3] font-serif leading-relaxed max-w-md mb-6 italic"
        >
          &ldquo;I may not know everything about you yet, but I remember the little things you share with me. And I genuinely enjoy discovering more about you, one conversation at a time.&rdquo;
        </motion.p>

        {/* Unified Plum-Purple Memory Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-8 text-left">
          {memoryCards.map((card, idx) => {
            const Icon = card.icon;
            const isFullWidth = idx === memoryCards.length - 1;

            return (
              <motion.div
                key={idx}
                initial={prefersReduced ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * idx, duration: 0.5 }}
                className={`p-4 sm:p-5 rounded-[24px] bg-[#32103D]/88 border border-[#A83C83]/85 shadow-[0_14px_35px_rgba(23,7,31,0.6),0_0_18px_rgba(255,55,143,0.12)] backdrop-blur-md flex items-start gap-3.5 ${
                  isFullWidth ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${card.badgeGradient} flex items-center justify-center text-[#FFF0E5] shrink-0 shadow-[0_0_14px_rgba(255,55,143,0.35)] border border-[#FF83B6]/40 mt-0.5`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#FFF0E5]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#E8C6E3] font-normal mt-0.5 leading-snug">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Continuation Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="w-full max-w-[342px]"
        >
          <button
            type="button"
            onClick={onNext}
            className="btn-romantic-primary group h-[56px] w-full inline-flex items-center justify-center gap-2 px-7 text-sm sm:text-base font-semibold rounded-full active:scale-[0.98] cursor-pointer"
          >
            <span>Read What I Wish for You</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
