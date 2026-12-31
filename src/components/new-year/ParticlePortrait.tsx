"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";
import { DecorativePinkRose } from "./DecorativeRose";

interface ParticlePortraitProps {
  onContinue: () => void;
}

interface WordTile {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  tx: number;
  ty: number;
  tw: number;
  th: number;
  angle: number;
  rotJitter: number;
  radius: number;
  delay: number;
  twinkleOffset: number;
}

interface OrbitPhraseSprite {
  text: string;
  baseAngle: number;
  orbitRadiusX: number;
  orbitRadiusY: number;
  speed: number;
  floatOffset: number;
  fontSize: number;
  color: string;
}

function buildPureWordMosaicCanvas(
  data: Uint8ClampedArray,
  sampleW: number,
  sampleH: number,
  displayW: number,
  displayH: number,
  dpr: number,
  phrase: string
): { canvas: HTMLCanvasElement; rowHeight: number } {
  const off = document.createElement("canvas");
  off.width = Math.round(displayW * dpr);
  off.height = Math.round(displayH * dpr);
  const mCtx = off.getContext("2d");
  const isCompact = displayW < 340;
  const fontSize = isCompact ? 6.9 : 7.4;
  const rowHeight = isCompact ? 5.6 : 6.0;

  if (!mCtx) return { canvas: off, rowHeight };

  mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // 100% pure text on a completely transparent canvas — ZERO photo bitmap drawn underneath
  mCtx.font = `900 ${fontSize}px 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif`;
  mCtx.textBaseline = "top";
  mCtx.textAlign = "left";

  const phraseChars = Array.from(phrase);
  let rowIdx = 0;

  for (let y = 1; y < displayH - rowHeight * 0.35; y += rowHeight) {
    let charCursor = (rowIdx * 5) % phraseChars.length;
    let x = 2;
    rowIdx += 1;

    while (x < displayW - 3) {
      const ch = phraseChars[charCursor % phraseChars.length];
      charCursor += 1;

      const chWidth =
        ch === " "
          ? fontSize * 0.28
          : Math.max(fontSize * 0.44, mCtx.measureText(ch).width * 0.88);

      if (ch !== " ") {
        const nx = (x + chWidth * 0.5) / displayW;
        const ny = (y + rowHeight * 0.5) / displayH;
        const px = Math.min(sampleW - 1, Math.max(0, Math.floor(nx * sampleW)));
        const py = Math.min(sampleH - 1, Math.max(0, Math.floor(ny * sampleH)));

        const idx = (py * sampleW + px) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const { lum } = enhanceVibrantColor(r, g, b);

        // Portrait spotlight weighting so Sania glows brightly from pure text while noisy edges recede subtly
        const dx = (nx - 0.5) / 0.3;
        const dy = (ny - 0.46) / 0.46;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const subjectWeight =
          dist <= 1 ? 1.0 : Math.max(0.32, 1.0 - (dist - 1) * 0.64);

        if (lum >= 18) {
          // Non-linear gamma boost + warm contrast so skin & maroon saree read crisply as pure letters
          const gamma = 0.72;
          const cr = Math.min(255, Math.round(Math.pow(r / 255, gamma) * 255));
          const cg = Math.min(255, Math.round(Math.pow(g / 255, gamma) * 255));
          const cb = Math.min(255, Math.round(Math.pow(b / 255, gamma) * 255));

          const lumAlpha =
            lum < 34 ? 0.16 : lum < 68 ? 0.48 : Math.min(1, 0.58 + (lum - 68) / 145);

          mCtx.globalAlpha = Math.min(1, lumAlpha * subjectWeight);
          mCtx.fillStyle = `rgb(${cr},${cg},${cb})`;
          mCtx.fillText(ch, x, y);
        }
      }

      x += chWidth + 0.08;
    }
  }

  mCtx.globalAlpha = 1;
  return { canvas: off, rowHeight };
}

function enhanceVibrantColor(r: number, g: number, b: number): {
  fill: string;
  lum: number;
} {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const satBoost = max > min ? 1.22 : 1.0;
  const avg = (r + g + b) / 3;

  const nr = Math.min(255, Math.max(0, Math.round(avg + (r - avg) * satBoost + 14)));
  const ng = Math.min(255, Math.max(0, Math.round(avg + (g - avg) * satBoost + 6)));
  const nb = Math.min(255, Math.max(0, Math.round(avg + (b - avg) * satBoost + 12)));

  return {
    fill: `rgb(${nr},${ng},${nb})`,
    lum,
  };
}

function FloatingPinkHeart({
  className,
  variant = "hot",
}: {
  className?: string;
  variant?: "hot" | "soft" | "peach";
}) {
  const uid = useId();
  const gradId = `${uid}-${variant}`;
  return (
    <svg viewBox="0 0 36 34" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="28%" r="70%">
          {variant === "hot" ? (
            <>
              <stop offset="0%" stopColor="#FF92C6" />
              <stop offset="45%" stopColor="#FF267D" />
              <stop offset="100%" stopColor="#7C0640" />
            </>
          ) : variant === "peach" ? (
            <>
              <stop offset="0%" stopColor="#FFF1DC" />
              <stop offset="45%" stopColor="#FF9AC7" />
              <stop offset="100%" stopColor="#FF267D" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FF65AE" />
              <stop offset="55%" stopColor="#A80C56" />
              <stop offset="100%" stopColor="#420229" />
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

export default function ParticlePortrait({ onContinue }: ParticlePortraitProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [phase, setPhase] = useState<"animating" | "crossfading" | "revealed">(
    prefersReduced ? "revealed" : "animating"
  );
  const [postRevealStep, setPostRevealStep] = useState<0 | 1>(0);
  const [imageError, setImageError] = useState(false);

  const handleSkip = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPhase("revealed");
  };

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = NEW_YEAR_CONTENT.assets.heroPortrait;

    img.onerror = () => {
      if (!cancelled) {
        setImageError(true);
        setPhase("revealed");
      }
    };

    img.onload = () => {
      if (cancelled) return;

      const lowEndDevice =
        typeof navigator !== "undefined" &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;

      if (lowEndDevice) {
        setPhase("revealed");
        return;
      }

      const displayW = canvas.clientWidth || 288;
      const displayH = canvas.clientHeight || 384;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(displayW * dpr);
      canvas.height = Math.round(displayH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sampleW = 148;
      const sampleH = 198;
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const oCtx = offscreen.getContext("2d");
      if (!oCtx) {
        setPhase("revealed");
        return;
      }

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = sampleW / sampleH;
      let sx = 0;
      let sy = 0;
      let sWidth = img.naturalWidth;
      let sHeight = img.naturalHeight;

      if (imgAspect > boxAspect) {
        sWidth = img.naturalHeight * boxAspect;
        sx = (img.naturalWidth - sWidth) / 2;
      } else {
        sHeight = img.naturalWidth / boxAspect;
        sy = Math.max(0, (img.naturalHeight - sHeight) * 0.14);
      }

      oCtx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, sampleW, sampleH);
      const data = oCtx.getImageData(0, 0, sampleW, sampleH).data;

      const centerX = displayW / 2;
      const centerY = displayH / 2;
      const isCompact = displayW < 340;

      // 1. Pre-render 100% pure-text typographic mosaic (zero photo pixels inside)
      const { canvas: mosaicCanvas, rowHeight } = buildPureWordMosaicCanvas(
        data,
        sampleW,
        sampleH,
        displayW,
        displayH,
        dpr,
        NEW_YEAR_CONTENT.portrait.mosaicPhrase
      );

      // 2. Slice the pure-text mosaic into individual flying word blocks that join together to form her face
      const wordTiles: WordTile[] = [];
      const tileH = rowHeight * 2;
      const tileW = isCompact ? 26 : 28;

      for (let ty = 0; ty < displayH - 2; ty += tileH) {
        const clampedH = Math.min(tileH, displayH - ty);
        for (let tx = 0; tx < displayW - 2; tx += tileW) {
          const clampedW = Math.min(tileW, displayW - tx);

          const sampleCx = Math.min(
            sampleW - 1,
            Math.floor(((tx + clampedW * 0.5) / displayW) * sampleW)
          );
          const sampleCy = Math.min(
            sampleH - 1,
            Math.floor(((ty + clampedH * 0.5) / displayH) * sampleH)
          );
          const idx = (sampleCy * sampleW + sampleCx) * 4;
          const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
          if (lum < 14) continue;

          const angle = Math.random() * Math.PI * 2;
          const radius = 55 + Math.random() * Math.max(displayW, displayH) * 0.65;
          const radialNorm = Math.min(
            1,
            Math.hypot((tx + clampedW * 0.5 - centerX) / centerX, (ty + clampedH * 0.5 - centerY) / centerY)
          );

          wordTiles.push({
            sx: Math.round(tx * dpr),
            sy: Math.round(ty * dpr),
            sw: Math.max(1, Math.round(clampedW * dpr)),
            sh: Math.max(1, Math.round(clampedH * dpr)),
            tx,
            ty,
            tw: clampedW,
            th: clampedH,
            angle,
            rotJitter: (Math.random() - 0.5) * 0.7,
            radius,
            delay: radialNorm * 0.12 + Math.random() * 0.08,
            twinkleOffset: Math.random() * Math.PI * 2,
          });
        }
      }

      const orbitPalette = ["#F5DCA6", "#FF83B6", "#FFF0E5"];
      const orbitPhraseTexts = NEW_YEAR_CONTENT.portrait.orbitPhrases;
      const orbitPhrases: OrbitPhraseSprite[] = Array.from({ length: 6 }, (_, i) => ({
        text: orbitPhraseTexts[i % orbitPhraseTexts.length],
        baseAngle: (Math.PI * 2 * i) / 6,
        orbitRadiusX: (displayW * 0.26) + (i % 2) * 18,
        orbitRadiusY: (displayH * 0.28) + (i % 3) * 16,
        speed: 0.00068 + (i % 3) * 0.00018,
        floatOffset: i * 1.05,
        fontSize: i % 3 === 0 ? (isCompact ? 12.5 : 13.5) : isCompact ? 10.5 : 11.5,
        color: orbitPalette[i % orbitPalette.length],
      }));

      const startTime = performance.now();
      const assemblyMs = NEW_YEAR_CONTENT.timings.particleAssemblyMs;
      const crossfadeStartMs = assemblyMs * 0.88;
      const crossfadeMs = NEW_YEAR_CONTENT.timings.crossfadeMs;
      const totalMs = crossfadeStartMs + crossfadeMs;
      let enteredCrossfade = false;

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const tRaw = Math.min(1, elapsed / assemblyMs);

        ctx.clearRect(0, 0, displayW, displayH);

        // Once nearly joined together, gently blend seamless full pure-text mosaic to seal 0.5px tile gaps
        const sealFrac = tRaw <= 0.72 ? 0 : Math.min(1, (tRaw - 0.72) / 0.26);
        const sealAlpha = 0.5 * (1 - Math.cos(Math.PI * sealFrac));

        // 1. Flying pure-text word tiles joining edge-to-edge to assemble Sania's portrait
        if (sealAlpha < 0.99) {
          for (let i = 0; i < wordTiles.length; i++) {
            const tile = wordTiles[i];
            const localT = Math.max(0, Math.min(1, (tRaw - tile.delay) / (1 - tile.delay)));
            const ease =
              localT < 0.5
                ? 4 * localT * localT * localT
                : 1 - Math.pow(-2 * localT + 2, 3) / 2;

            const swirlTheta = tile.angle + (1 - ease) * 2.9;
            const swirlRadius = tile.radius * (1 - ease);
            const targetCx = tile.tx + tile.tw * 0.5;
            const targetCy = tile.ty + tile.th * 0.5;
            const vortexX = centerX + Math.cos(swirlTheta) * swirlRadius;
            const vortexY = centerY + Math.sin(swirlTheta) * swirlRadius;

            const curX = vortexX * (1 - ease) + targetCx * ease;
            const curY = vortexY * (1 - ease) + targetCy * ease;
            const scale = 1.2 - 0.2 * ease;
            const shimmer = 0.85 + 0.15 * Math.sin(elapsed * 0.004 + tile.twinkleOffset);

            ctx.save();
            ctx.translate(curX, curY);
            ctx.rotate(tile.rotJitter * (1 - ease));
            ctx.scale(scale, scale);
            ctx.globalAlpha = (0.35 + 0.65 * ease) * shimmer * (1 - sealAlpha);
            ctx.drawImage(
              mosaicCanvas,
              tile.sx,
              tile.sy,
              tile.sw,
              tile.sh,
              -tile.tw * 0.5,
              -tile.th * 0.5,
              tile.tw,
              tile.th
            );
            ctx.restore();
          }
        }

        // 2. Seamless locked pure-text word portrait ("I LOVE YOU SANIA ♥" only, zero underlying image)
        if (sealAlpha > 0.01) {
          const gentleFloat = Math.sin(elapsed * 0.0022) * 1.1 * (1 - Math.min(1, elapsed / totalMs));
          ctx.globalAlpha = sealAlpha;
          ctx.drawImage(mosaicCanvas, 0, gentleFloat, displayW, displayH);
        }

        // 3. Orbiting glowing "I LOVE YOU SANIA" phrases swirling around as the portrait builds
        const overallProgress = Math.min(1, elapsed / totalMs);
        const phraseFade =
          overallProgress < 0.7
            ? 0.96
            : Math.max(0, 1 - (overallProgress - 0.7) / 0.28);
        if (phraseFade > 0.02) {
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          for (let b = 0; b < orbitPhrases.length; b++) {
            const op = orbitPhrases[b];
            const theta = op.baseAngle + elapsed * op.speed;
            const bx = centerX + Math.cos(theta) * op.orbitRadiusX;
            const by =
              centerY -
              14 +
              Math.sin(theta) * op.orbitRadiusY +
              Math.sin(elapsed * 0.002 + op.floatOffset) * 8;
            const depthPulse = 0.78 + 0.22 * Math.sin(theta + Math.PI / 4);

            ctx.save();
            ctx.translate(bx, by);
            ctx.globalAlpha = 0.95 * phraseFade * depthPulse;
            ctx.shadowColor = "rgba(255, 55, 143, 0.75)";
            ctx.shadowBlur = 10;
            ctx.fillStyle = op.color;
            ctx.font = `italic 600 ${op.fontSize}px 'Playfair Display', Georgia, serif`;
            ctx.fillText(op.text, 0, 0);
            ctx.restore();
          }
        }

        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        if (elapsed < totalMs) {
          if (elapsed >= crossfadeStartMs && !enteredCrossfade) {
            enteredCrossfade = true;
            setPhase("crossfading");
          }
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setPhase("revealed");
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    return () => {
      cancelled = true;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReduced]);

  const effectivePhase = prefersReduced ? "revealed" : phase;
  const showPhoto = effectivePhase === "crossfading" || effectivePhase === "revealed";

  return (
    <section className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#200B29] via-[#300C3D] to-[#17071F] px-5 sm:px-6 pt-[calc(4.1rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))]">
      {/* Deep Plum & Magenta Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(255,38,125,0.22) 0%, rgba(120,12,84,0.28) 42%, rgba(22,5,31,0) 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,38,125,0.45) 0%, rgba(38,7,46,0) 75%)",
        }}
      />

      {/* Soft Pink Bokeh Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-20 right-[-12px] z-0 h-20 w-20 rounded-full bg-[#FF65AE]/18 blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-24 left-[-16px] z-0 h-24 w-24 rounded-full bg-[#FF267D]/16 blur-xl"
      />

      {/* Top-Left Translucent Plum/Pink Curved Ribbon */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 h-40 w-40 opacity-85"
      >
        <defs>
          <linearGradient id="portraitRibbonTL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF267D" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#6A0B52" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#16051F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 L138 0 C102 30, 60 36, 36 80 C18 112, 10 144, 0 168 Z"
          fill="url(#portraitRibbonTL)"
        />
      </svg>

      {/* Bottom-Right Curved Wave + Layered Pink Rose */}
      <svg
        viewBox="0 0 220 220"
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 z-0 h-44 w-44 opacity-85"
      >
        <defs>
          <linearGradient id="portraitWaveBR" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#A61066" stopOpacity="0.68" />
            <stop offset="60%" stopColor="#46083B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#16051F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M220 220 L46 220 C88 188, 134 182, 168 136 C194 102, 206 72, 220 42 Z"
          fill="url(#portraitWaveBR)"
        />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-3 -bottom-3 z-0 opacity-85"
      >
        <DecorativePinkRose className="h-24 w-24 sm:h-28 sm:w-28" />
      </div>

      {/* Subtle Floating Rose Petals & Sparkles Near Edges */}
      <motion.span
        aria-hidden="true"
        animate={prefersReduced ? undefined : { opacity: [0.4, 0.95, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed top-36 left-4 z-0 text-xs text-[#FFF1DC]/75"
      >
        ✦
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={prefersReduced ? undefined : { opacity: [0.9, 0.35, 0.9] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none fixed bottom-28 left-6 z-0 text-xs text-[#FF65AE]/80"
      >
        ✦
      </motion.span>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
        {/* 2. Sanctuary Label with Flanking Decorative Lines */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-4 flex w-full items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF65AE]/65" />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF65AE]/65 bg-[#22062B]/85 px-4 py-1.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#FFF1DC] shadow-[0_0_16px_rgba(255,38,125,0.22)] backdrop-blur-md">
            <span aria-hidden="true" className="text-xs text-[#FFD28C]">
              ✦
            </span>
            <span>SANCTUARY OF 2026</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF65AE]/65" />
        </motion.div>

        {/* 3. Portrait Card + Surrounding Floating Hearts & Corner Rose */}
        <div
          className={`relative transition-all duration-500 ${
            postRevealStep === 0
              ? "w-[74vw] max-w-[292px] aspect-[3/4]"
              : "w-[172px] sm:w-[186px] aspect-[3/4]"
          }`}
        >
          {/* Floating Shaded Pink Hearts Around Portrait Margins (Outside Card) */}
          {postRevealStep === 0 && (
            <>
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [-3, 4, -3], rotate: [-10, -4, -10] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-7 -left-8 z-30 drop-shadow-[0_4px_10px_rgba(255,38,125,0.5)]"
              >
                <FloatingPinkHeart className="h-6 w-6" variant="hot" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [3, -3, 3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="pointer-events-none absolute top-40 -left-7 z-30 opacity-85"
              >
                <FloatingPinkHeart className="h-4 w-4" variant="soft" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [-2, 3, -2] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="pointer-events-none absolute top-56 -left-8 z-30 opacity-90"
              >
                <FloatingPinkHeart className="h-3.5 w-3.5" variant="hot" />
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [-4, 4, -4], rotate: [10, 4, 10] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="pointer-events-none absolute top-2 -right-9 z-30 drop-shadow-[0_4px_14px_rgba(255,38,125,0.55)]"
              >
                <FloatingPinkHeart className="h-8 w-8" variant="hot" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [3, -4, 3] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                className="pointer-events-none absolute top-36 -right-7 z-30 opacity-90"
              >
                <FloatingPinkHeart className="h-4 w-4" variant="hot" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                className="pointer-events-none absolute bottom-16 -right-8 z-30 drop-shadow-[0_4px_12px_rgba(255,38,125,0.45)]"
              >
                <FloatingPinkHeart className="h-6 w-6" variant="hot" />
              </motion.div>
            </>
          )}

          {/* Subtle Portrait Outer Magenta Aura */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : { opacity: [0.55, 0.85, 0.55] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-1.5 rounded-[30px] bg-gradient-to-tr from-[#FF267D]/35 via-[#FF65AE]/20 to-[#93146E]/35 blur-md"
          />

          {/* Main Portrait Frame */}
          <div className="relative h-full w-full overflow-hidden rounded-[28px] border-[1.5px] border-[#FF65AE]/90 bg-[#14041C] shadow-[0_0_28px_rgba(255,38,125,0.48),0_22px_55px_rgba(10,2,16,0.85)]">
            {!imageError ? (
              <Image
                src={NEW_YEAR_CONTENT.assets.heroPortrait}
                alt="Portrait of Sania Naz"
                fill
                preload={true}
                sizes="(max-width: 640px) 76vw, 292px"
                onError={() => setImageError(true)}
                className={`object-cover object-top transition-[opacity,transform] duration-[1800ms] ease-in-out ${
                  showPhoto ? "opacity-100 scale-100" : "opacity-0 scale-[1.015]"
                }`}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#26072E] to-[#16051F] p-6">
                <span className="font-serif text-4xl italic text-[#FFF1DC]">NAZ</span>
              </div>
            )}

            {/* Subtle Dark Plum Gradient at Bottom of Portrait */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-[#190421] via-[#190421]/55 to-transparent" />

            {/* Particle Canvas Overlay */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 h-full w-full transition-opacity duration-[1800ms] ease-in-out ${
                effectivePhase !== "animating" ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* NAZ Bottom Center Name with Flanking Hairlines */}
            <motion.div
              initial={false}
              animate={{ opacity: showPhoto ? 1 : 0.7 }}
              transition={{ duration: 0.8 }}
              className="pointer-events-none absolute bottom-4 inset-x-6 z-30 flex items-center justify-center gap-3"
            >
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FFF1DC]/45" />
              <span className="font-serif text-sm sm:text-base font-medium tracking-[0.34em] uppercase text-[#FFF1DC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                NAZ
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FFF1DC]/45" />
            </motion.div>
          </div>

          {/* Small Glowing Heart at Bottom Center Border of Portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-1/2 z-40 -translate-x-1/2 drop-shadow-[0_0_10px_rgba(255,38,125,0.9)]"
          >
            <FloatingPinkHeart className="h-4 w-4" variant="peach" />
          </div>

          {/* Subtle Decorative Pink Rose Near Lower-Left Corner */}
          {postRevealStep === 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -left-5 z-40 drop-shadow-[0_8px_16px_rgba(10,2,16,0.75)]"
            >
              <DecorativePinkRose className="h-16 w-16 sm:h-[72px] sm:w-[72px]" />
            </div>
          )}
        </div>

        {/* Skip Animation Button */}
        {effectivePhase === "animating" && (
          <button
            type="button"
            onClick={handleSkip}
            className="mt-5 rounded-full border border-[#FF65AE]/40 bg-[#22062B]/80 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-[#FFF1DC]/85 transition hover:border-[#FF65AE] hover:text-[#FFF1DC] focus-visible:outline-2 focus-visible:outline-[#FF65AE] cursor-pointer"
          >
            {NEW_YEAR_CONTENT.portrait.skipLabel}
          </button>
        )}

        {/* 4 & 5. Romantic Quote + Divider + Continue Button (or Step 1 Chand Shayari) */}
        <motion.div
          initial={false}
          animate={
            showPhoto
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 12, filter: "blur(4px)" }
          }
          transition={{ duration: 0.75, delay: 0.1 }}
          className={`mt-5 w-full ${showPhoto ? "pointer-events-auto" : "pointer-events-none"}`}
        >
          <AnimatePresence mode="wait">
            {postRevealStep === 0 && (
              <motion.div
                key="reveal-caption"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                className="flex flex-col items-center"
              >
                <p className="max-w-[330px] sm:max-w-sm font-serif text-[23px] sm:text-[26px] italic leading-[1.32] text-[#FFF1DC]">
                  &ldquo;{NEW_YEAR_CONTENT.portrait.caption}&rdquo;
                </p>

                {/* Decorative Divider with Pink Heart Underneath */}
                <div className="my-4 flex w-44 items-center justify-center gap-2.5">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF65AE]/70" />
                  <FloatingPinkHeart className="h-3 w-3 shrink-0 drop-shadow-[0_0_6px_rgba(255,38,125,0.8)]" variant="peach" />
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF65AE]/70" />
                </div>

                {/* Continue Button: Hot Pink Left to Deep Magenta Right */}
                <button
                  type="button"
                  onClick={() => setPostRevealStep(1)}
                  className="btn-romantic-primary group relative inline-flex h-[56px] w-full max-w-[342px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 text-base font-medium tracking-wide text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF83B6] active:scale-[0.98] cursor-pointer"
                >
                  {!prefersReduced && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                  )}
                  <span className="relative z-10">{NEW_YEAR_CONTENT.portrait.continueLabel}</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>
            )}

            {postRevealStep === 1 && (
              <motion.div
                key="reveal-shayari-1"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                className="rounded-[28px] border border-[#A83C83] bg-[#32103D]/90 p-5 sm:p-6 shadow-xl backdrop-blur-xl"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#FF65AE]/40 bg-[#2C0838]">
                  <div
                    className="h-7 w-7 rounded-full shadow-[0_0_16px_rgba(255,241,220,0.55)]"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 32%, #FFFDF8 0%, #F2E2BE 60%, #C8A66A 100%)",
                    }}
                  />
                </div>

                <div className="space-y-1.5 font-serif text-lg sm:text-xl leading-relaxed">
                  {NEW_YEAR_CONTENT.portrait.shayariOne.lines.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === NEW_YEAR_CONTENT.portrait.shayariOne.lines.length - 1
                          ? "pt-1 italic text-[#FF9AC7]"
                          : "text-[#FFF1DC]/95"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#FF65AE]/20 pt-4">
                  <button
                    type="button"
                    onClick={() => setPostRevealStep(0)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#FFF1DC]/25 px-4 py-2 text-xs font-medium text-[#FFF1DC]/80 hover:border-[#FF65AE]/60 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={onContinue}
                    className="btn-romantic-primary inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-xs sm:text-sm font-medium text-white cursor-pointer"
                  >
                    <span>Little Things About You</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
