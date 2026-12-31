"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { FinaleSlideId, NEW_YEAR_CONTENT } from "@/config/newYearContent";

interface NewYearFinaleProps {
  onBack: () => void;
  onContinueToVideo: () => void;
  initialCelebrating?: boolean;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

function SubtleGoldenFireworks({ active }: { active: boolean }) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const sparks: FireworkSpark[] = [];
    const palette = ["#FFF0E5", "#F5DCA6", "#FF83B6", "#FF378F"];

    const spawnBurst = () => {
      const cx = (0.15 + Math.random() * 0.7) * window.innerWidth;
      const cy = (0.12 + Math.random() * 0.35) * window.innerHeight;
      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 1.1 + Math.random() * 2.2;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.9,
          color: palette[i % palette.length],
          size: 1.4 + Math.random() * 1.4,
        });
      }
    };

    spawnBurst();
    const spawnTimer = window.setInterval(spawnBurst, 1900);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.025;
        s.alpha -= 0.012;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      window.clearInterval(spawnTimer);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [active, prefersReduced]);

  if (!active || prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}

export default function NewYearFinale({
  onBack,
  onContinueToVideo,
  initialCelebrating = false,
}: NewYearFinaleProps) {
  const prefersReduced = useReducedMotion();
  const slides = NEW_YEAR_CONTENT.finale.slideOrder;
  const [slideIndex, setSlideIndex] = useState(initialCelebrating ? slides.length - 1 : 0);
  const [celebrating, setCelebrating] = useState(initialCelebrating);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activePart: FinaleSlideId = slides[slideIndex] || "thank-you";
  const showFireworks = activePart === "question" || celebrating;

  const handleChoose = (choice: string) => {
    setSelectedChoice(choice);
    setCelebrating(true);
  };

  const markFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 sm:px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <SubtleGoldenFireworks active={showFireworks} />

      <div className="relative z-20 mx-auto flex w-full max-w-lg flex-col items-center">
        {!celebrating && (
          <div className="mb-5 flex items-center gap-2 rounded-full border border-[#A83C83]/70 bg-[#17071F]/75 px-3 py-1.5 backdrop-blur-md" aria-label="Finale progress">
            {slides.map((id, idx) => (
              <button
                key={id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Go to finale part ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === slideIndex
                    ? "w-7 bg-gradient-to-r from-[#FFF0E5] via-[#FF83B6] to-[#FF378F]"
                    : "w-2 bg-[#A83C83]/50 hover:bg-[#FF83B6]/70"
                }`}
              />
            ))}
          </div>
        )}

        <div className="w-full overflow-hidden rounded-[30px] border-[1.5px] border-[#A83C83] bg-[#32103D]/88 p-5 sm:p-8 text-center shadow-[0_26px_70px_rgba(23,7,31,0.82),0_0_30px_rgba(255,55,143,0.2)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            {celebrating ? (
              <motion.div
                key="celebration"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="flex flex-col items-center"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#200B29]/90 px-3.5 py-1 text-[11px] font-medium tracking-[0.18em] uppercase text-[#F5DCA6]">
                  <Sparkles className="h-3 w-3 text-[#FF83B6]" />
                  <span>{selectedChoice || "2027 Begins"}</span>
                </div>

                {/* Cute & Funny Photo Finale */}
                <div className="relative my-5 h-60 w-44 sm:h-64 sm:w-48 overflow-hidden rounded-[24px] border-[1.5px] border-[#FF83B6]/85 bg-[#17071F] shadow-[0_0_28px_rgba(255,55,143,0.4)]">
                  {!failedImages[NEW_YEAR_CONTENT.assets.funnyFinalePhoto] ? (
                    <Image
                      src={NEW_YEAR_CONTENT.assets.funnyFinalePhoto}
                      alt="Sania's cute funny smile"
                      fill
                      preload={true}
                      sizes="192px"
                      onError={() => markFailed(NEW_YEAR_CONTENT.assets.funnyFinalePhoto)}
                      className="object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-serif text-3xl italic text-[#F5DCA6]">
                      🍓❤️
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17071F]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 inset-x-2 text-[11px] font-medium tracking-wide text-[#F5DCA6]">
                    {NEW_YEAR_CONTENT.finale.celebration.funnyCaption}
                  </span>
                </div>

                <p className="mb-3 text-xs tracking-wider uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.finale.celebration.banner}
                </p>

                <div className="space-y-1.5 font-serif text-2xl sm:text-3xl leading-snug text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.finale.celebration.lines.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === NEW_YEAR_CONTENT.finale.celebration.lines.length - 1
                          ? "italic text-[#FF83B6]"
                          : undefined
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <p className="mt-5 font-serif text-xl sm:text-3xl font-semibold text-[#F5DCA6] drop-shadow-[0_2px_12px_rgba(255,131,182,0.3)]">
                  {NEW_YEAR_CONTENT.finale.celebration.signOff}
                </p>

                <div className="mt-7 w-full max-w-[320px]">
                  <button
                    type="button"
                    onClick={onContinueToVideo}
                    className="btn-romantic-primary group h-[54px] w-full inline-flex items-center justify-center gap-2 rounded-full px-6 text-sm sm:text-base font-semibold active:scale-[0.98] cursor-pointer"
                  >
                    <span>{NEW_YEAR_CONTENT.finale.celebration.continueToVideoLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ) : activePart === "thank-you" ? (
              <motion.div
                key="part-thank-you"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {NEW_YEAR_CONTENT.finale.partA.eyebrow}
                </span>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#FFF0E5]">
                  {NEW_YEAR_CONTENT.finale.partA.title}
                </h2>
                <div className="my-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#E8C6E3]">
                  {NEW_YEAR_CONTENT.finale.partA.lines.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === NEW_YEAR_CONTENT.finale.partA.lines.length - 1
                          ? "pt-2 font-serif text-lg sm:text-xl italic text-[#FF83B6]"
                          : undefined
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="part-question-collage"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="flex flex-col items-center"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#200B29]/90 px-3.5 py-1 text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5DCA6]">
                  <Sparkles className="h-3 w-3 shrink-0 text-[#FF83B6]" />
                  <span>{NEW_YEAR_CONTENT.finale.partF.eyebrow}</span>
                </span>

                {/* Photo Collage of ALL Uploaded Moments */}
                <div className="my-5 grid w-full grid-cols-4 gap-1.5 sm:gap-2 rounded-2xl border border-[#A83C83]/70 bg-[#17071F]/85 p-2 shadow-xl">
                  {NEW_YEAR_CONTENT.assets.collagePhotos.map((photo, idx) => (
                    <div
                      key={photo.src}
                      className={`relative aspect-[3/4] overflow-hidden rounded-xl border border-[#FF83B6]/45 bg-[#200B29] ${
                        idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                      }`}
                    >
                      {!failedImages[photo.src] ? (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          preload={true}
                          sizes="(max-width: 640px) 22vw, 110px"
                          onError={() => markFailed(photo.src)}
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-lg">
                          ✨
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <p className="mb-3.5 max-w-sm rounded-2xl border border-[#A83C83]/50 bg-[#200B29]/75 px-4 py-2 text-xs sm:text-sm italic leading-relaxed text-[#E8C6E3]">
                  {NEW_YEAR_CONTENT.finale.partF.midnightNote}
                </p>

                <h2 className="font-serif text-[26px] sm:text-4xl font-semibold text-[#FFF0E5] drop-shadow-[0_2px_14px_rgba(255,55,143,0.28)]">
                  {NEW_YEAR_CONTENT.finale.partF.heading}
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#E8C6E3]">
                  {NEW_YEAR_CONTENT.finale.partF.subheading}
                </p>
                <p className="mt-2 font-serif text-xl sm:text-2xl italic text-[#FF83B6]">
                  {NEW_YEAR_CONTENT.finale.partF.question}
                </p>

                <div className="mt-5 flex w-full flex-col gap-3">
                  {NEW_YEAR_CONTENT.finale.partF.choices.map((choice, idx) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => handleChoose(choice)}
                      className={
                        idx === 0
                          ? "btn-romantic-primary w-full rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold focus-visible:outline-2 focus-visible:outline-[#FF83B6] active:scale-[0.98] cursor-pointer"
                          : "btn-romantic-secondary w-full rounded-full px-6 py-3.5 text-sm sm:text-base font-medium text-[#F5DCA6] focus-visible:outline-2 focus-visible:outline-[#FF83B6] active:scale-[0.98] cursor-pointer"
                      }
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Controls for Thank You & Final Question */}
          {!celebrating && (
            <div className="mt-7 flex items-center justify-between border-t border-[#A83C83]/45 pt-5">
              <button
                type="button"
                onClick={() =>
                  slideIndex === 0 ? onBack() : setSlideIndex((i) => i - 1)
                }
                className="btn-romantic-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#FF83B6] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>

              {activePart !== "question" && (
                <button
                  type="button"
                  onClick={() => setSlideIndex((i) => Math.min(slides.length - 1, i + 1))}
                  className="btn-romantic-primary inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#FF83B6] active:scale-95 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
