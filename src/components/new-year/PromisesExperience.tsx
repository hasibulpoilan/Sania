"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cpu, HeartHandshake } from "lucide-react";
import { NEW_YEAR_CONTENT, PromisesSlideId } from "@/config/newYearContent";

interface PromisesExperienceProps {
  onBack: () => void;
  onContinue: () => void;
}

export default function PromisesExperience({
  onBack,
  onContinue,
}: PromisesExperienceProps) {
  const prefersReduced = useReducedMotion();
  const slides = NEW_YEAR_CONTENT.promises.slideOrder;
  const [slideIndex, setSlideIndex] = useState(0);

  const activePart: PromisesSlideId = slides[slideIndex] || "proposal";
  const isFirst = slideIndex === 0;
  const isLast = slideIndex === slides.length - 1;

  return (
    <section className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 sm:px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center">
        {/* Progress Dots */}
        <div className="mb-5 flex items-center gap-2 rounded-full border border-[#A83C83]/70 bg-[#17071F]/75 px-3 py-1.5 backdrop-blur-md" aria-label="Promises progress">
          {slides.map((id, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Go to promise slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === slideIndex
                  ? "w-7 bg-gradient-to-r from-[#FFF0E5] via-[#FF83B6] to-[#FF378F]"
                  : "w-2 bg-[#A83C83]/50 hover:bg-[#FF83B6]/70"
              }`}
            />
          ))}
        </div>

        <div className="w-full overflow-hidden rounded-[30px] border-[1.5px] border-[#A83C83] bg-[#32103D]/88 p-6 sm:p-8 text-center shadow-[0_26px_70px_rgba(23,7,31,0.78),0_0_28px_rgba(255,55,143,0.18)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            {activePart === "proposal" && (
              <motion.div
                key="part-d"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.promises.partD.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.promises.partD.title}
                </h2>

                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : { rotate: [-5, 5, -5], y: [0, -5, 0] }
                  }
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="my-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#A83C83] bg-[#200B29]/90 shadow-[0_0_30px_rgba(255,55,143,0.28)]"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14 text-[#FF83B6]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="32" cy="14" r="4.5" />
                    <path d="M32 19 L32 36" />
                    <path d="M32 24 C25 22, 20 18, 17 14" />
                    <path d="M32 24 C39 22, 44 26, 47 20" />
                    <path d="M32 36 L24 50" />
                    <path d="M32 36 L41 47 L46 44" />
                    <path d="M48 12 L48 8 L53 7 L53 11" strokeWidth="1.4" />
                  </svg>
                </motion.div>

                <div className="space-y-3 text-base sm:text-lg leading-relaxed">
                  <p className="text-[#E8C6E3]">
                    {NEW_YEAR_CONTENT.promises.partD.lines[0]}
                  </p>
                  <p className="text-[#E8C6E3]">
                    {NEW_YEAR_CONTENT.promises.partD.lines[1]}
                  </p>
                  <p className="pt-1 font-serif text-xl sm:text-2xl italic text-[#FF83B6]">
                    {NEW_YEAR_CONTENT.promises.partD.lines[2]}
                  </p>
                </div>
              </motion.div>
            )}

            {activePart === "tech-promise" && (
              <motion.div
                key="part-tech"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.promises.techPromise.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.promises.techPromise.title}
                </h2>

                <div className="my-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A83C83] bg-[#200B29]/90 text-[#F5DCA6] shadow-[0_0_25px_rgba(255,55,143,0.28)]">
                  <Cpu className="h-8 w-8" />
                </div>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed">
                  <p className="text-[#E8C6E3]">
                    {NEW_YEAR_CONTENT.promises.techPromise.lines[0]}
                  </p>
                  <p className="text-[#E8C6E3]">
                    {NEW_YEAR_CONTENT.promises.techPromise.lines[1]}
                  </p>
                  <p className="pt-1 font-serif text-xl sm:text-2xl italic text-[#FF83B6]">
                    {NEW_YEAR_CONTENT.promises.techPromise.lines[2]}
                  </p>
                </div>
              </motion.div>
            )}

            {activePart === "promise" && (
              <motion.div
                key="part-mature"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.promises.partE.eyebrow}
                </span>
                {NEW_YEAR_CONTENT.promises.partE.title ? (
                  <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#FFF0E5]">
                    {NEW_YEAR_CONTENT.promises.partE.title}
                  </h2>
                ) : null}

                <div className="my-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#A83C83] bg-[#200B29]/90 text-[#FF83B6] shadow-[0_0_22px_rgba(255,55,143,0.25)]">
                  <HeartHandshake className="h-7 w-7" />
                </div>

                <div className="mb-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#E8C6E3]">
                  {NEW_YEAR_CONTENT.promises.partE.lines.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === NEW_YEAR_CONTENT.promises.partE.lines.length - 1
                          ? "pt-1 font-serif text-lg sm:text-xl italic text-[#F5DCA6]"
                          : undefined
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#A83C83]/45 pt-5">
            <button
              type="button"
              onClick={() => (isFirst ? onBack() : setSlideIndex((i) => i - 1))}
              className="btn-romantic-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#FF83B6] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={() => (isLast ? onContinue() : setSlideIndex((i) => i + 1))}
              className="btn-romantic-primary inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#FF83B6] active:scale-95 cursor-pointer"
            >
              <span>{isLast ? "Continue" : "Next"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
