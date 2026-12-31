"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { LittleThingsSlideId, NEW_YEAR_CONTENT } from "@/config/newYearContent";

interface LittleThingsExperienceProps {
  currentSlideIndex: number;
  onSlideChange: (index: number) => void;
  onBackToPortrait: () => void;
  onContinue: () => void;
}

export default function LittleThingsExperience({
  currentSlideIndex,
  onSlideChange,
  onBackToPortrait,
  onContinue,
}: LittleThingsExperienceProps) {
  const prefersReduced = useReducedMotion();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const slides = NEW_YEAR_CONTENT.littleThings.slideOrder;
  const activeSlideId: LittleThingsSlideId = slides[currentSlideIndex] || "notices";
  const isFirst = currentSlideIndex === 0;
  const isLast = currentSlideIndex === slides.length - 1;

  const markImageFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 sm:px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center">
        {/* Slide Progress Dots */}
        <div className="mb-5 flex items-center gap-2 rounded-full border border-[#A83C83]/70 bg-[#17071F]/75 px-3 py-1.5 backdrop-blur-md" aria-label="Memory slide progress">
          {slides.map((id, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => onSlideChange(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlideIndex
                  ? "w-7 bg-gradient-to-r from-[#FFF0E5] via-[#FF83B6] to-[#FF378F]"
                  : "w-2 bg-[#A83C83]/50 hover:bg-[#FF83B6]/70"
              }`}
            />
          ))}
        </div>

        {/* Slide Card */}
        <div className="relative w-full overflow-hidden rounded-[30px] border-[1.5px] border-[#A83C83] bg-[#32103D]/88 p-6 sm:p-8 shadow-[0_24px_65px_rgba(23,7,31,0.78),0_0_28px_rgba(255,55,143,0.18)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            {activeSlideId === "notices" && (
              <motion.div
                key="slide-notices"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.littleThings.slideNotices.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.littleThings.slideNotices.title}
                </h2>

                <div className="mt-5 grid w-full grid-cols-1 gap-2.5 text-left">
                  {NEW_YEAR_CONTENT.littleThings.slideNotices.items.map((item, idx) => (
                    <motion.div
                      key={item}
                      initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="flex items-start gap-3 rounded-2xl border border-[#A83C83]/55 bg-[#200B29]/75 px-4 py-3 text-sm text-[#FFF0E5]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF83B6]" />
                      <span className="leading-snug">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <p className="mt-6 font-serif text-base sm:text-lg italic text-[#FF83B6]">
                  {NEW_YEAR_CONTENT.littleThings.slideNotices.closingLine}
                </p>
              </motion.div>
            )}

            {activeSlideId === "effort" && (
              <motion.div
                key="slide-effort"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="relative flex flex-col items-center text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 h-40 w-40 rounded-full opacity-35 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,55,143,0.45) 0%, transparent 70%)",
                  }}
                />
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  <Sparkles className="h-3 w-3 text-[#FF83B6]" />
                  {NEW_YEAR_CONTENT.littleThings.slideEffort.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.littleThings.slideEffort.title}
                </h2>

                <div className="my-6 space-y-5 text-sm sm:text-base leading-relaxed text-[#E8C6E3]">
                  {NEW_YEAR_CONTENT.littleThings.slideEffort.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === NEW_YEAR_CONTENT.littleThings.slideEffort.paragraphs.length - 1
                          ? "font-serif text-lg sm:text-xl italic text-[#F5DCA6]"
                          : undefined
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSlideId === "moments" && (
              <motion.div
                key="slide-moments"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.littleThings.slideMoments.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.littleThings.slideMoments.title}
                </h2>

                {/* Curated Real Photo Trio */}
                <div className="mt-5 grid w-full grid-cols-3 gap-2.5">
                  {NEW_YEAR_CONTENT.littleThings.slideMoments.galleryPhotos.map((photo) => (
                    <div
                      key={photo.src}
                      className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#FF83B6]/65 bg-[#17071F] shadow-[0_0_16px_rgba(255,55,143,0.22)]"
                    >
                      {!failedImages[photo.src] ? (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          loading="eager"
                          sizes="(max-width: 640px) 30vw, 150px"
                          onError={() => markImageFailed(photo.src)}
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xl">
                          ✨
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17071F]/85 via-transparent to-transparent" />
                      <span className="absolute bottom-1.5 inset-x-1 text-center text-[9.5px] leading-tight font-medium text-[#F5DCA6]">
                        {photo.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Editorial Moment Chips */}
                <div className="mt-5 flex w-full flex-col gap-2 text-left">
                  {NEW_YEAR_CONTENT.littleThings.slideMoments.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#A83C83]/55 bg-[#200B29]/75 px-3.5 py-2.5 text-xs sm:text-sm text-[#FFF0E5]"
                    >
                      <span className="mt-0.5 text-[#F5DCA6]">✦</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 font-serif text-base sm:text-lg italic text-[#FF83B6]">
                  {NEW_YEAR_CONTENT.littleThings.slideMoments.closingLine}
                </p>
              </motion.div>
            )}

            {activeSlideId === "answer" && (
              <motion.div
                key="slide-answer"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.littleThings.slideAnswer.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.littleThings.slideAnswer.title}
                </h2>

                <div className="my-8 space-y-3 font-serif text-xl sm:text-2xl leading-relaxed">
                  {NEW_YEAR_CONTENT.littleThings.slideAnswer.lines.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === NEW_YEAR_CONTENT.littleThings.slideAnswer.lines.length - 1
                          ? "pt-1 italic text-[#FF83B6]"
                          : "text-[#FFF0E5]"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Footer */}
          <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#A83C83]/45 pt-5">
            <button
              type="button"
              onClick={() => (isFirst ? onBackToPortrait() : onSlideChange(currentSlideIndex - 1))}
              className="btn-romantic-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#FF83B6] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isFirst ? "Portrait" : "Back"}</span>
            </button>

            <button
              type="button"
              onClick={() => (isLast ? onContinue() : onSlideChange(currentSlideIndex + 1))}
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
