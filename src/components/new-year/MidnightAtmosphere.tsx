"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface AmbientParticle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  kind: "gold" | "petal" | "heart";
  drift: number;
}

const AMBIENT_PARTICLES: AmbientParticle[] = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: ((i * 19 + 7) % 94) + 3,
  size: i % 4 === 0 ? 11 + (i % 4) : 3 + (i % 3),
  duration: 12 + (i % 7) * 2.1,
  delay: (i % 6) * 1.2,
  kind: i % 4 === 0 ? "petal" : i % 5 === 0 ? "heart" : "gold",
  drift: i % 2 === 0 ? 18 : -18,
}));

export default function MidnightAtmosphere() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#200B29] via-[#300C3D] to-[#17071F]"
    >
      {/* Layered Deep Plum, Magenta & Purple Ambient Glows */}
      <div
        className="absolute -top-24 left-1/2 h-[65vh] w-[96vw] -translate-x-1/2 rounded-full opacity-75 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,55,143,0.24) 0%, rgba(132,42,165,0.34) 48%, rgba(32,11,41,0) 76%)",
        }}
      />
      <div
        className="absolute bottom-[-14vh] left-1/2 h-[52vh] w-[84vw] -translate-x-1/2 rounded-full opacity-65 blur-[115px]"
        style={{
          background:
            "radial-gradient(circle, rgba(201,29,119,0.28) 0%, rgba(48,12,61,0.32) 55%, rgba(23,7,31,0) 80%)",
        }}
      />

      {/* Soft Pink Bokeh Orbs */}
      <div className="absolute top-20 right-[-24px] h-28 w-28 rounded-full bg-[#FF83B6]/16 blur-2xl" />
      <div className="absolute bottom-24 left-[-24px] h-32 w-32 rounded-full bg-[#FF378F]/14 blur-2xl" />

      {/* Subtle Vignette that keeps purple/plum rich */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 40%, rgba(23,7,31,0.58) 100%)",
        }}
      />

      {/* Subtle Film Grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Delicate Golden Sparkles, Soft Hearts & Rose Petals */}
      {!prefersReduced &&
        AMBIENT_PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "105vh", x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: "-10vh",
              x: [0, p.drift, -p.drift * 0.5, 0],
              opacity: [0, p.kind === "petal" ? 0.55 : 0.78, 0.42, 0],
              rotate: p.kind === "petal" ? [0, 120, 240] : 0,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              width: p.kind === "heart" ? 9 : p.size,
              height: p.kind === "petal" ? p.size * 1.35 : p.kind === "heart" ? 9 : p.size,
            }}
          >
            {p.kind === "gold" ? (
              <div
                className="h-full w-full rounded-full"
                style={{
                  background: "radial-gradient(circle, #FFF0E5 0%, #F5DCA6 65%, transparent 100%)",
                  boxShadow: "0 0 8px rgba(245,220,166,0.7)",
                }}
              />
            ) : p.kind === "heart" ? (
              <svg viewBox="0 0 24 22" className="h-full w-full fill-[#FF83B6]/70">
                <path d="M12 20.5 C12 20.5 2 14.2 2 7.5 C2 4.1 4.6 1.6 7.7 1.6 C9.7 1.6 11.3 2.8 12 4.1 C12.7 2.8 14.3 1.6 16.3 1.6 C19.4 1.6 22 4.1 22 7.5 C22 14.2 12 20.5 12 20.5 Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 32" className="h-full w-full drop-shadow-sm">
                <defs>
                  <linearGradient id={`petal-${p.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF378F" />
                    <stop offset="100%" stopColor="#842AA5" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 1 C20 8, 22 20, 12 31 C2 20, 4 8, 12 1 Z"
                  fill={`url(#petal-${p.id})`}
                />
              </svg>
            )}
          </motion.div>
        ))}
    </div>
  );
}
