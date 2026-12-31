"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Music, VolumeX } from "lucide-react";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";
import GlowingHeartOrbit from "./GlowingHeartOrbit";

interface OpeningScreenProps {
  onOpen: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

function getKolkataMidnightInfo() {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: NEW_YEAR_CONTENT.meta.timezone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const getVal = (type: string) =>
      Number(parts.find((p) => p.type === type)?.value || "0");

    const year = getVal("year");
    const month = getVal("month");
    const day = getVal("day");
    const hour = getVal("hour");
    const minute = getVal("minute");
    const second = getVal("second");

    if (year >= 2027) {
      return {
        label: "JANUARY 1, 2027 • MIDNIGHT IST",
        countdown: null,
      };
    }

    if (year === 2026 && month === 12 && day === 31) {
      const remSec = 24 * 3600 - (hour * 3600 + minute * 60 + second);
      const hh = String(Math.floor(remSec / 3600)).padStart(2, "0");
      const mm = String(Math.floor((remSec % 3600) / 60)).padStart(2, "0");
      const ss = String(remSec % 60).padStart(2, "0");
      return {
        label: "DEC 31, 2026 • MIDNIGHT IST",
        countdown: `${hh}:${mm}:${ss} TO 2027`,
      };
    }

    return {
      label: "NEW YEAR'S EVE • MIDNIGHT IST",
      countdown: null,
    };
  } catch {
    return {
      label: "NEW YEAR 2027 • IST",
      countdown: null,
    };
  }
}

export default function OpeningScreen({
  onOpen,
  isMusicPlaying,
  onToggleMusic,
}: OpeningScreenProps) {
  const prefersReduced = useReducedMotion();
  const [revealedLines, setRevealedLines] = useState<number>(prefersReduced ? 3 : 0);
  const [istInfo, setIstInfo] = useState<{
    label: string;
    countdown: string | null;
  }>({
    label: "DEC 31, 2026 • MIDNIGHT IST",
    countdown: null,
  });

  useEffect(() => {
    const firstTick = window.setTimeout(() => {
      setIstInfo(getKolkataMidnightInfo());
    }, 0);
    const clockTimer = window.setInterval(() => {
      setIstInfo(getKolkataMidnightInfo());
    }, 1000);
    return () => {
      window.clearTimeout(firstTick);
      window.clearInterval(clockTimer);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    const timers: number[] = [];
    NEW_YEAR_CONTENT.opening.lines.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setRevealedLines((prev) => Math.max(prev, idx + 1));
      }, 450 + idx * 750);
      timers.push(t);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [prefersReduced]);

  const effectiveRevealed = prefersReduced
    ? NEW_YEAR_CONTENT.opening.lines.length
    : revealedLines;
  const allRevealed = effectiveRevealed >= NEW_YEAR_CONTENT.opening.lines.length;

  return (
    <section className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#200B29] via-[#300C3D] to-[#17071F] px-5 pt-[calc(4.1rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))]">
      {/* Soft Curved Pink Ribbon Waves in Top-Left & Bottom-Right Corners */}
      <svg
        viewBox="0 0 220 220"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 h-44 w-44 opacity-85"
      >
        <defs>
          <linearGradient id="ribbonTopLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF378F" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#842AA5" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#200B29" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 L150 0 C115 35, 70 42, 42 88 C22 120, 12 155, 0 185 Z"
          fill="url(#ribbonTopLeft)"
        />
        <path
          d="M0 0 L105 0 C82 28, 48 36, 28 72 C14 98, 8 124, 0 142 Z"
          fill="#FF83B6"
          opacity="0.2"
        />
      </svg>

      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 z-0 h-48 w-48 opacity-85"
      >
        <defs>
          <linearGradient id="ribbonBottomRight" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#C91D77" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#842AA5" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#17071F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M240 240 L70 240 C112 204, 155 196, 185 150 C208 116, 218 82, 240 48 Z"
          fill="url(#ribbonBottomRight)"
        />
        <path
          d="M240 240 L118 240 C145 212, 178 205, 198 170 C216 140, 224 114, 240 94 Z"
          fill="#FF83B6"
          opacity="0.2"
        />
      </svg>

      {/* Ambient Magenta-Purple Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_46%,rgba(201,29,119,0.28)_0%,rgba(48,12,61,0.1)_48%,rgba(23,7,31,0)_75%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
        {/* Full-Width Countdown Capsule */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-3.5 flex w-full items-center gap-3 rounded-full border border-[#A83C83] bg-[#32103D]/85 px-4 py-2.5 shadow-[0_0_24px_rgba(255,55,143,0.25)] backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="shrink-0 text-sm text-[#F5DCA6] drop-shadow-[0_0_8px_rgba(245,220,166,0.85)]"
          >
            ✦
          </span>
          <span className="flex-1 text-center text-[11px] sm:text-xs font-medium leading-snug tracking-[0.14em] uppercase text-[#FFF0E5]">
            {istInfo.label}
            {istInfo.countdown ? ` • ${istInfo.countdown}` : ""}
          </span>
        </motion.div>

        {/* Romantic Introductory Quote + Flanking Pink Lines & Heart */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex w-full flex-col items-center"
        >
          <p className="max-w-[310px] sm:max-w-sm font-serif text-[17px] sm:text-lg italic leading-snug text-[#FFF0E5]">
            {NEW_YEAR_CONTENT.opening.themeBanner}
          </p>

          <div className="mt-2.5 flex w-56 items-center justify-center gap-2.5">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#FF83B6]/45 to-[#FF83B6]/85" />
            <svg viewBox="0 0 24 22" className="h-3 w-3 shrink-0 fill-[#FF378F]" aria-hidden="true">
              <path d="M12 20.5 C12 20.5 2 14.2 2 7.5 C2 4.1 4.6 1.6 7.7 1.6 C9.7 1.6 11.3 2.8 12 4.1 C12.7 2.8 14.3 1.6 16.3 1.6 C19.4 1.6 22 4.1 22 7.5 C22 14.2 12 20.5 12 20.5 Z" />
            </svg>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#FF83B6]/45 to-[#FF83B6]/85" />
          </div>
        </motion.div>

        {/* Central Glowing Heart Orbital Composition */}
        <GlowingHeartOrbit />

        {/* Main Emotional Content */}
        <div className="mt-1 flex w-full flex-col items-center">
          <motion.div
            initial={false}
            animate={effectiveRevealed >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <p className="font-serif text-[25px] sm:text-3xl italic leading-tight text-[#FFF0E5]">
              {NEW_YEAR_CONTENT.opening.lines[0]}
            </p>
            <svg
              viewBox="0 0 210 10"
              aria-hidden="true"
              className="mt-0.5 h-2 w-48 text-[#FF83B6]"
            >
              <path
                d="M4 7 Q105 1, 206 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </motion.div>

          <motion.p
            initial={false}
            animate={effectiveRevealed >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="mt-1.5 text-sm sm:text-base font-normal tracking-wide text-[#E8C6E3]"
          >
            {NEW_YEAR_CONTENT.opening.lines[1]}
          </motion.p>

          <motion.div
            initial={false}
            animate={effectiveRevealed >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-1.5 flex flex-col items-center"
          >
            <h1 className="font-serif text-[32px] sm:text-4xl font-bold leading-tight tracking-tight text-[#FFF0E5]">
              Naz, this{" "}
              <span className="bg-gradient-to-r from-[#FF378F] via-[#FF83B6] to-[#F5DCA6] bg-clip-text text-transparent">
                one
              </span>{" "}
              is for you.
            </h1>

            <svg
              viewBox="0 0 180 42"
              aria-hidden="true"
              className="mt-1 h-9 w-40 text-[#FF378F] drop-shadow-[0_0_8px_rgba(255,55,143,0.5)]"
            >
              <path
                d="M14 34 Q92 22, 166 25"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M90 36 C82 28, 70 20, 73 11 C75 5, 83 5, 89 12 C95 5, 103 5, 105 11 C108 20, 96 28, 90 36 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* Unified Signature Gradient CTA Button */}
        <motion.div
          initial={false}
          animate={allRevealed ? { opacity: 1, y: 0 } : { opacity: 0.9, y: 3 }}
          transition={{ duration: 0.45 }}
          className="mt-3.5 w-full"
        >
          <button
            type="button"
            onClick={onOpen}
            className="btn-romantic-primary group relative inline-flex h-[58px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 text-base sm:text-lg font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF83B6] active:scale-[0.98] cursor-pointer"
          >
            {!prefersReduced && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ["-120%", "220%"] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            )}
            <span className="relative z-10">{NEW_YEAR_CONTENT.opening.ctaLabel}</span>
            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Secondary Music Control Synchronized with Top "Sound On" */}
        <div className="mt-3 flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className="btn-romantic-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-[#FF83B6] active:scale-95 cursor-pointer"
          >
            {isMusicPlaying ? (
              <>
                <Music className="h-3.5 w-3.5 text-[#FF83B6]" />
                <span>Music playing (tap to pause)</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#FF378F]" />
                <span>Music paused (tap to play)</span>
              </>
            )}
          </button>

          {!allRevealed && (
            <button
              type="button"
              onClick={() => setRevealedLines(NEW_YEAR_CONTENT.opening.lines.length)}
              className="text-[11px] font-medium tracking-wider uppercase text-[#E8C6E3]/65 transition hover:text-[#FF83B6] cursor-pointer py-0.5 px-2"
            >
              {NEW_YEAR_CONTENT.opening.skipLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
