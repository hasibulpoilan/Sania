"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  type: "heart" | "sparkle" | "petal";
  color: string;
  drift: number;
}

const PARTICLE_TYPES: ("heart" | "sparkle" | "petal")[] = [
  "heart",
  "sparkle",
  "petal",
  "heart",
  "sparkle",
];
const PARTICLE_COLORS = ["#FF378F", "#FF83B6", "#F5DCA6", "#C91D77", "#842AA5"];

const PARTICLES: Particle[] = Array.from({ length: 22 }).map((_, i) => ({
  id: i,
  x: ((i * 37 + 11) % 92) + 4,
  size: i % 3 === 2 ? 12 + (i % 5) : 9 + ((i * 5) % 10),
  duration: 11 + ((i * 3) % 10),
  delay: (i * 0.8) % 6,
  type: PARTICLE_TYPES[i % PARTICLE_TYPES.length],
  color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  drift: i % 2 === 0 ? 14 : -14,
}));

export default function FloatingParticles() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#200B29] via-[#300C3D] to-[#17071F]"
    >
      {/* Layered Deep Plum, Magenta & Purple Ambient Blooms */}
      <div
        className="absolute -top-24 left-1/2 h-[65vh] w-[96vw] -translate-x-1/2 rounded-full opacity-70 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,55,143,0.22) 0%, rgba(132,42,165,0.34) 45%, rgba(32,11,41,0) 76%)",
        }}
      />
      <div
        className="absolute bottom-[-12vh] left-1/2 h-[50vh] w-[85vw] -translate-x-1/2 rounded-full opacity-60 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(201,29,119,0.28) 0%, rgba(48,12,61,0.32) 55%, rgba(23,7,31,0) 80%)",
        }}
      />

      {/* Soft Corner Bokeh & Vignette */}
      <div className="absolute top-20 right-[-24px] h-28 w-28 rounded-full bg-[#FF83B6]/15 blur-2xl" />
      <div className="absolute bottom-24 left-[-24px] h-32 w-32 rounded-full bg-[#FF378F]/14 blur-2xl" />

      {/* Top-Left & Bottom-Right Curved Translucent Plum-Pink Ribbons */}
      <svg
        viewBox="0 0 220 220"
        className="absolute top-0 left-0 h-44 w-44 opacity-80"
      >
        <defs>
          <linearGradient id="globalRibbonTL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF378F" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#842AA5" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#200B29" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 L150 0 C112 34, 66 42, 38 86 C18 118, 10 150, 0 180 Z"
          fill="url(#globalRibbonTL)"
        />
      </svg>

      <svg
        viewBox="0 0 220 220"
        className="absolute right-0 bottom-0 h-48 w-48 opacity-80"
      >
        <defs>
          <linearGradient id="globalRibbonBR" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#C91D77" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#842AA5" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#17071F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M220 220 L48 220 C90 188, 134 182, 168 136 C194 102, 206 72, 220 42 Z"
          fill="url(#globalRibbonBR)"
        />
      </svg>

      {/* Delicate Floating Hearts, Golden Sparkles & Rose Petals */}
      {!prefersReduced &&
        PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "106vh", x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: "-10vh",
              x: [0, p.drift, -p.drift * 0.4, 0],
              opacity: [0, 0.72, 0.48, 0],
              rotate: p.type === "petal" ? [0, 110, 220] : [-6, 6, -6],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              width: p.size,
              height: p.type === "petal" ? p.size * 1.35 : p.size,
            }}
          >
            {p.type === "heart" && (
              <svg
                viewBox="0 0 24 24"
                fill={p.color}
                className="h-full w-full opacity-75 drop-shadow-[0_0_6px_rgba(255,55,143,0.45)]"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}

            {p.type === "sparkle" && (
              <svg
                viewBox="0 0 24 24"
                fill={p.color}
                className="h-full w-full opacity-80 drop-shadow-[0_0_6px_rgba(245,220,166,0.55)]"
              >
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
            )}

            {p.type === "petal" && (
              <svg viewBox="0 0 24 32" className="h-full w-full opacity-65">
                <defs>
                  <linearGradient id={`fp-petal-${p.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF378F" />
                    <stop offset="100%" stopColor="#842AA5" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 1 C20 8, 22 20, 12 31 C2 20, 4 8, 12 1 Z"
                  fill={`url(#fp-petal-${p.id})`}
                />
              </svg>
            )}
          </motion.div>
        ))}
    </div>
  );
}
