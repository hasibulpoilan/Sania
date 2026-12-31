"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowRight, Sparkles, Heart } from "lucide-react";

interface WelcomeSectionProps {
  onOpenSurprise: () => void;
}

export default function WelcomeSection({ onOpenSurprise }: WelcomeSectionProps) {
  const prefersReduced = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.58 },
      colors: ["#FF378F", "#FF83B6", "#F5DCA6", "#C91D77", "#842AA5"],
      disableForReducedMotion: true,
    });

    setTimeout(() => {
      confetti({
        particleCount: 75,
        spread: 110,
        origin: { y: 0.52 },
        colors: ["#F5DCA6", "#FF378F", "#842AA5", "#FFF0E5"],
        disableForReducedMotion: true,
      });
    }, 280);

    setTimeout(() => {
      onOpenSurprise();
    }, 1300);
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-md w-full text-center flex flex-col items-center">
        {/* Top Badge: "✦ 🎁 A Personalized Digital Gift ✦" */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-xs font-medium text-[#FFF0E5] shadow-[0_0_22px_rgba(255,55,143,0.22)] mb-5 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F5DCA6]" />
          <span className="text-base">🎁</span>
          <span className="tracking-wide font-medium">A Personalized Digital Gift</span>
          <Sparkles className="w-3.5 h-3.5 text-[#FF83B6]" />
        </motion.div>

        {/* Delicate Heart Divider line above Name */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center gap-3 w-44 mb-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/65" />
          <Heart className="w-3.5 h-3.5 text-[#FF378F] fill-current drop-shadow-[0_0_8px_rgba(255,55,143,0.75)]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/65" />
        </motion.div>

        {/* Heading: "Hey Sania!" with hand-drawn heart doodle */}
        <div className="relative inline-block mb-3">
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-5xl sm:text-6xl font-serif font-bold tracking-tight px-3 text-[#FFF0E5]"
          >
            Hey{" "}
            <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
              Sania!
            </span>
          </motion.h1>

          {/* Hand-drawn style pink heart doodle on the right */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, rotate: -15, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 12, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute -top-1 -right-6 sm:-right-8 text-[#FF83B6]"
          >
            <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
              <path
                d="M12 20 C6 12, 14 4, 20 10 C26 4, 34 12, 28 20 C22 28, 20 32, 20 32 C20 32, 18 28, 12 20 Z"
                stroke="#FF83B6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* Sub-texts matching exact original wording */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-lg text-[#FFF0E5] font-medium leading-relaxed mb-1.5"
        >
          Someone has prepared a little surprise just for you.
        </motion.p>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xs sm:text-sm text-[#E8C6E3] font-serif italic max-w-xs mb-3"
        >
          A small gift filled with a little thought and lots of smiles.
        </motion.p>

        {/* Delicate Heart Divider line below Subtext */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex items-center justify-center gap-3 w-40 mb-5"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#A83C83]" />
          <Heart className="w-2.5 h-2.5 text-[#FF83B6] fill-current" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#A83C83]" />
        </motion.div>

        {/* CENTREPIECE: 3D Glossy Magenta Gift Box with Champagne-Gold Ribbon & Tag */}
        <div
          className="relative my-2 cursor-pointer select-none"
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Open Gift Box"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          <div className="relative w-64 h-60 sm:w-72 sm:h-68 flex items-center justify-center">
            {/* Soft Magenta-Purple Bloom Behind Gift */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full opacity-75 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,55,143,0.34) 0%, rgba(132,42,165,0.28) 55%, rgba(32,11,41,0) 80%)",
              }}
            />

            {/* Multi-layered Golden & Pink Glowing Orbital Rings */}
            <div className="absolute bottom-5 w-56 sm:w-64 h-16 rounded-[100%] border-2 border-[#F5DCA6]/65 shadow-[0_0_24px_rgba(245,220,166,0.45)] pointer-events-none" />
            <div className="absolute bottom-7 w-44 sm:w-52 h-12 rounded-[100%] border border-[#FF83B6]/60 shadow-[0_0_20px_rgba(255,55,143,0.45)] pointer-events-none" />
            <div className="absolute bottom-3 w-60 sm:w-68 h-20 rounded-[100%] bg-gradient-to-t from-[#FF378F]/20 to-transparent blur-md pointer-events-none" />

            {/* Floating Pink Hearts around Box */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [-4, 4, -4], x: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -top-1 left-6 text-[#FF378F] drop-shadow-[0_0_10px_rgba(255,55,143,0.65)] z-15"
            >
              <Heart className="w-6 h-6 fill-current" />
            </motion.div>
            <motion.div
              animate={prefersReduced ? undefined : { y: [4, -4, 4], x: [2, -2, 2] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-8 right-6 text-[#FF83B6] drop-shadow-[0_0_8px_rgba(255,131,182,0.6)] z-15"
            >
              <Heart className="w-5 h-5 fill-current" />
            </motion.div>
            <motion.div
              animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-14 -left-2 text-[#FF83B6] z-15"
            >
              <Heart className="w-4 h-4 fill-current" />
            </motion.div>
            <motion.div
              animate={prefersReduced ? undefined : { y: [3, -3, 3] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 1.2 }}
              className="absolute bottom-16 -right-1 text-[#F5DCA6] z-15"
            >
              <Heart className="w-4 h-4 fill-current" />
            </motion.div>

            {/* Champagne-Gold Four-Pointed Sparkles */}
            <motion.div
              animate={prefersReduced ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute top-14 left-1 text-[#F5DCA6] z-15"
            >
              ✦
            </motion.div>
            <motion.div
              animate={prefersReduced ? undefined : { scale: [1.15, 0.85, 1.15], opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 2.8, delay: 0.4 }}
              className="absolute top-16 right-2 text-[#F5DCA6] text-lg z-15"
            >
              ✦
            </motion.div>

            {/* Magic Burst upon opening */}
            <AnimatePresence>
              {isOpening && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: [0, 1, 0], scale: [0.3, 1.9, 2.4] }}
                  transition={{ duration: 1 }}
                  className="absolute z-30 w-36 h-36 rounded-full bg-gradient-to-tr from-[#F5DCA6] via-[#FF378F] to-[#842AA5] blur-xl pointer-events-none"
                />
              )}
            </AnimatePresence>

            {/* 3D Glossy Magenta Gift Box with Champagne-Gold Ribbon */}
            <motion.svg
              viewBox="0 0 260 260"
              className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-[0_18px_35px_rgba(23,7,31,0.8)] overflow-visible z-10"
              animate={
                !isOpening
                  ? prefersReduced
                    ? undefined
                    : { y: [0, -6, 0] }
                  : { scale: [1, 1.05, 1] }
              }
              transition={
                !isOpening
                  ? { repeat: Infinity, duration: 4, ease: "easeInOut" }
                  : { duration: 0.4 }
              }
            >
              <defs>
                <linearGradient id="refBoxFront" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF378F" />
                  <stop offset="60%" stopColor="#C91D77" />
                  <stop offset="100%" stopColor="#842AA5" />
                </linearGradient>
                <linearGradient id="refBoxSide" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A81866" />
                  <stop offset="100%" stopColor="#5D1673" />
                </linearGradient>
                <linearGradient id="refBoxTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF83B6" />
                  <stop offset="100%" stopColor="#FF378F" />
                </linearGradient>

                <linearGradient id="refGoldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF0E5" />
                  <stop offset="35%" stopColor="#F5DCA6" />
                  <stop offset="75%" stopColor="#E4B865" />
                  <stop offset="100%" stopColor="#B8832E" />
                </linearGradient>
                <linearGradient id="refGoldRibbonSide" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E4B865" />
                  <stop offset="100%" stopColor="#9A6B20" />
                </linearGradient>
                <linearGradient id="refGoldBow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF5E1" />
                  <stop offset="45%" stopColor="#F5DCA6" />
                  <stop offset="85%" stopColor="#DFAD54" />
                  <stop offset="100%" stopColor="#A97422" />
                </linearGradient>

                <radialGradient id="refInnerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF0E5" stopOpacity="0.95" />
                  <stop offset="60%" stopColor="#FF83B6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#FF378F" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g id="magenta-box-base">
                <path d="M68 124 L130 157 L130 216 L68 183 Z" fill="url(#refBoxFront)" />
                <path d="M130 157 L192 124 L192 183 L130 216 Z" fill="url(#refBoxSide)" />
                <path d="M94 138 L108 145 L108 204 L94 197 Z" fill="url(#refGoldRibbon)" />
                <path d="M152 145 L166 138 L166 197 L152 204 Z" fill="url(#refGoldRibbonSide)" />

                {isOpening && (
                  <ellipse cx="130" cy="125" rx="50" ry="22" fill="url(#refInnerGlow)" />
                )}
              </g>

              {/* Hanging Heart Gift Tag */}
              <g id="gift-tag" transform="translate(142, 148) rotate(12)">
                <path d="M0 0 L6 10" stroke="#F5DCA6" strokeWidth="1.5" />
                <rect x="0" y="8" width="22" height="28" rx="4" fill="#FFF0E5" stroke="#E4B865" strokeWidth="1" />
                <circle cx="11" cy="13" r="2" fill="#B8832E" />
                <path
                  d="M11 26 C9 22, 6 23.5, 6 21 C6 19, 9 19, 11 21 C13 19, 16 19, 16 21 C16 23.5, 13 22, 11 26 Z"
                  fill="#FF378F"
                />
              </g>

              {/* Animated Box Lid with Golden Satin Bow */}
              <motion.g
                id="magenta-box-lid"
                animate={
                  isOpening
                    ? { y: -58, x: 18, rotate: -22, opacity: 0.95 }
                    : { y: 0, x: 0, rotate: 0 }
                }
                transition={
                  isOpening
                    ? { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                    : { duration: 0.3 }
                }
              >
                <path d="M130 76 L200 111 L130 146 L60 111 Z" fill="url(#refBoxTop)" />
                <path d="M60 111 L130 146 L130 159 L60 124 Z" fill="url(#refBoxFront)" />
                <path d="M130 146 L200 111 L200 124 L130 159 Z" fill="url(#refBoxSide)" />

                <path d="M91 92 L106 100 L146 80 L131 72 Z" fill="url(#refGoldRibbon)" />
                <path d="M154 88 L169 96 L130 116 L115 108 Z" fill="url(#refGoldRibbon)" />
                <path d="M91 127 L106 134 L106 147 L91 140 Z" fill="url(#refGoldRibbon)" />
                <path d="M154 134 L169 127 L169 140 L154 147 Z" fill="url(#refGoldRibbonSide)" />

                <path
                  d="M130 96 C98 64, 70 80, 102 104 C118 108, 130 99, 130 96 Z"
                  fill="url(#refGoldBow)"
                  stroke="#B8832E"
                  strokeWidth="0.8"
                />
                <path
                  d="M130 96 C162 64, 190 80, 158 104 C142 108, 130 99, 130 96 Z"
                  fill="url(#refGoldBow)"
                  stroke="#B8832E"
                  strokeWidth="0.8"
                />
                <path d="M130 90 C108 58, 125 52, 130 85 Z" fill="url(#refGoldBow)" opacity="0.9" />
                <path d="M130 90 C152 58, 135 52, 130 85 Z" fill="url(#refGoldBow)" opacity="0.9" />
                <ellipse cx="130" cy="98" rx="10" ry="9" fill="url(#refGoldRibbon)" stroke="#9A6B20" strokeWidth="1" />
              </motion.g>
            </motion.svg>
          </div>
        </div>

        {/* Primary Action Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-5 w-full max-w-[342px]"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="btn-romantic-primary group relative h-[56px] w-full inline-flex items-center justify-center px-8 text-base sm:text-lg font-semibold rounded-full active:scale-[0.98] cursor-pointer overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>{isOpening ? "Opening Surprise..." : "Open Your Surprise"}</span>
              <span className="text-xl">🎁</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
