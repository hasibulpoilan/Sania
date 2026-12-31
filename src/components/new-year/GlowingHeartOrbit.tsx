"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

function ShadedHeart({
  className,
  variant = "ruby",
}: {
  className?: string;
  variant?: "ruby" | "soft" | "peach";
}) {
  const uid = useId();
  const gradId = `${uid}-${variant}`;
  return (
    <svg viewBox="0 0 36 34" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="28%" r="70%">
          {variant === "ruby" ? (
            <>
              <stop offset="0%" stopColor="#FF83B6" />
              <stop offset="45%" stopColor="#FF378F" />
              <stop offset="100%" stopColor="#781276" />
            </>
          ) : variant === "soft" ? (
            <>
              <stop offset="0%" stopColor="#FF83B6" />
              <stop offset="55%" stopColor="#C91D77" />
              <stop offset="100%" stopColor="#32103D" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FFF0E5" />
              <stop offset="45%" stopColor="#F5DCA6" />
              <stop offset="100%" stopColor="#FF83B6" />
            </>
          )}
        </radialGradient>
      </defs>
      <path
        d="M18 31.2 C18 31.2 3.2 21.6 3.2 11.4 C3.2 6.2 7.2 2.4 11.8 2.4 C14.9 2.4 17 4.2 18 6.1 C19 4.2 21.1 2.4 24.2 2.4 C28.8 2.4 32.8 6.2 32.8 11.4 C32.8 21.6 18 31.2 18 31.2 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export default function GlowingHeartOrbit() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative my-2 flex h-[222px] w-full max-w-[330px] items-center justify-center select-none sm:h-[240px]">
      {/* Magenta & Purple Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full opacity-85 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,55,143,0.34) 0%, rgba(132,42,165,0.34) 48%, rgba(32,11,41,0) 76%)",
        }}
      />

      {/* Scattered Dimensional Floating Hearts & Champagne-Gold Sparkles */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [-3, 4, -3], rotate: [-8, -3, -8] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-2 left-3 z-20 drop-shadow-[0_6px_14px_rgba(255,55,143,0.48)]"
      >
        <ShadedHeart className="h-8 w-8 sm:h-9 sm:w-9" variant="ruby" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [3, -4, 3], rotate: [10, 4, 10] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="pointer-events-none absolute bottom-1 left-0 z-20 opacity-85 blur-[0.6px] drop-shadow-[0_8px_16px_rgba(132,42,165,0.6)]"
      >
        <ShadedHeart className="h-10 w-10 sm:h-11 sm:w-11" variant="soft" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [-3, 3, -3], rotate: [8, 14, 8] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none absolute top-20 right-1 z-20 drop-shadow-[0_6px_12px_rgba(255,55,143,0.45)]"
      >
        <ShadedHeart className="h-6 w-6 sm:h-7 sm:w-7" variant="ruby" />
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute top-6 right-5 z-20 opacity-85">
        <ShadedHeart className="h-3 w-3" variant="soft" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-5 right-7 z-20 opacity-85">
        <ShadedHeart className="h-3.5 w-3.5" variant="soft" />
      </div>

      {/* Tiny Twinkling Champagne-Gold Four-Pointed Sparkles */}
      <motion.span
        aria-hidden="true"
        animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-14 left-1 z-20 text-sm text-[#F5DCA6] drop-shadow-[0_0_6px_rgba(245,220,166,0.85)]"
      >
        ✦
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={prefersReduced ? undefined : { opacity: [0.9, 0.35, 0.9], scale: [1.1, 0.85, 1.1] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        className="pointer-events-none absolute bottom-12 right-8 z-20 text-xs text-[#F5DCA6] drop-shadow-[0_0_6px_rgba(245,220,166,0.85)]"
      >
        ✦
      </motion.span>

      {/* Tilted Elliptical Orbit Passing Behind & Across Main Ring */}
      <svg
        viewBox="0 0 320 220"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="orbitStroke" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FF83B6" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#842AA5" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F5DCA6" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <g transform="rotate(-21 160 110)">
          <ellipse
            cx="160"
            cy="110"
            rx="128"
            ry="34"
            fill="none"
            stroke="url(#orbitStroke)"
            strokeWidth="1.4"
            opacity="0.72"
          />
        </g>
      </svg>

      {/* Main Concentric Neon Pink Rings */}
      <div className="relative z-20 flex h-[196px] w-[196px] sm:h-[212px] sm:w-[212px] items-center justify-center rounded-full border-[1.5px] border-[#FF83B6]/90 bg-gradient-to-b from-[#32103D] via-[#200B29] to-[#17071F] shadow-[0_0_28px_rgba(255,55,143,0.52),inset_0_0_24px_rgba(255,55,143,0.28)]">
        <motion.div
          aria-hidden="true"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-[6px] rounded-full border border-[#A83C83]/70 shadow-[0_0_12px_rgba(255,131,182,0.3)]"
        />

        {/* Glossy Faceted Magenta-Pink Heart + "2026 → 2027" */}
        <div className="relative z-10 flex flex-col items-center justify-center pt-1">
          <motion.div
            animate={prefersReduced ? undefined : { scale: [1, 1.055, 1, 1.03, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="drop-shadow-[0_0_20px_rgba(255,55,143,0.78)]"
          >
            <svg
              viewBox="0 0 100 92"
              className="h-16 w-[70px] sm:h-[70px] sm:w-[76px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="facetBase" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#FF83B6" />
                  <stop offset="45%" stopColor="#FF378F" />
                  <stop offset="100%" stopColor="#781276" />
                </linearGradient>
              </defs>
              <path
                d="M50 86 C50 86 9 58 9 30 C9 15.5 20.5 6 33 6 C41.5 6 47.2 10.8 50 16.5 C52.8 10.8 58.5 6 67 6 C79.5 6 91 15.5 91 30 C91 58 50 86 50 86 Z"
                fill="url(#facetBase)"
              />
              <polygon points="33,6 50,16.5 34,36 14,22" fill="#FFB3D2" opacity="0.72" />
              <polygon points="14,22 34,36 26,56 9,30" fill="#FF378F" opacity="0.82" />
              <polygon points="50,16.5 67,6 86,22 66,36" fill="#FF83B6" opacity="0.78" />
              <polygon points="34,36 50,16.5 66,36 50,55" fill="#D31579" opacity="0.9" />
              <polygon points="66,36 86,22 91,30 74,56" fill="#B0156B" opacity="0.85" />
              <polygon points="26,56 34,36 50,55 50,86" fill="#842AA5" opacity="0.88" />
              <polygon points="50,55 66,36 74,56 50,86" fill="#5D1673" opacity="0.92" />
              <path
                d="M17 24 C17 15, 25 10, 34 10"
                fill="none"
                stroke="#FFF0E5"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d="M50 86 C50 86 9 58 9 30 C9 15.5 20.5 6 33 6 C41.5 6 47.2 10.8 50 16.5 C52.8 10.8 58.5 6 67 6 C79.5 6 91 15.5 91 30 C91 58 50 86 50 86 Z"
                fill="none"
                stroke="#FF83B6"
                strokeWidth="1.2"
                opacity="0.72"
              />
            </svg>
          </motion.div>

          <span className="mt-2.5 text-xs sm:text-sm font-medium tracking-[0.26em] text-[#FFF0E5] drop-shadow-[0_0_8px_rgba(255,131,182,0.5)]">
            2026 → 2027
          </span>
        </div>
      </div>

      {/* Traveling Glowing Peach Heart Along Orbit */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [98, 108, 92, 98],
                y: [-46, -34, -52, -46],
                scale: [1, 1.12, 0.96, 1],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={prefersReduced ? { x: 98, y: -46 } : undefined}
        className="pointer-events-none absolute z-30 drop-shadow-[0_0_12px_rgba(245,220,166,0.9)]"
      >
        <ShadedHeart className="h-4 w-4 sm:h-[18px] sm:w-[18px]" variant="peach" />
      </motion.div>
    </div>
  );
}
