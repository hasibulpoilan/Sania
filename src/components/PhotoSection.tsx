"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { SURPRISE_CONFIG } from "@/config/surprise";
import { Flower2, Heart, ArrowRight } from "lucide-react";

interface PhotoSectionProps {
  onNext: () => void;
}

export default function PhotoSection({ onNext }: PhotoSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-md w-full text-center flex flex-col items-center">
        {/* Subtitle Badge with Flanking Lines */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Flower2 className="w-3.5 h-3.5 text-[#FF83B6]" />
            <span>A Special Memory</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        {/* Romantic Portrait Frame matching reference UI */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative my-3 w-[74vw] max-w-[292px] aspect-[3/4]"
        >
          {/* Outer magenta halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-[30px] bg-gradient-to-tr from-[#FF378F]/35 via-[#FF83B6]/20 to-[#842AA5]/35 blur-md"
          />

          {/* Main Portrait Frame */}
          <div className="relative h-full w-full overflow-hidden rounded-[28px] border-[1.5px] border-[#FF83B6]/90 bg-[#17071F] shadow-[0_0_28px_rgba(255,55,143,0.45),0_22px_55px_rgba(23,7,31,0.85)]">
            {SURPRISE_CONFIG.photoUrl ? (
              <Image
                src={SURPRISE_CONFIG.photoUrl}
                alt="Sania"
                fill
                preload={true}
                sizes="(max-width: 640px) 76vw, 292px"
                className="object-cover object-top"
              />
            ) : null}

            {/* Subtle Plum Bottom Gradient Overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-[#17071F] via-[#17071F]/55 to-transparent" />

            {/* Champagne-Gold Label */}
            <div className="pointer-events-none absolute bottom-4 inset-x-6 z-20 flex items-center justify-center gap-3">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#F5DCA6]/45" />
              <span className="font-serif text-sm font-medium tracking-[0.34em] uppercase text-[#F5DCA6] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                SANIA
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#F5DCA6]/45" />
            </div>
          </div>

          {/* Bottom Center Glowing Heart */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-1/2 z-30 -translate-x-1/2 text-[#FF378F] drop-shadow-[0_0_10px_rgba(255,55,143,0.9)]"
          >
            <Heart className="h-4 w-4 fill-current" />
          </div>

          {/* Floating margin hearts without covering photo */}
          <motion.div
            animate={prefersReduced ? undefined : { y: [-4, 4, -4], rotate: [-8, 0, -8] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="pointer-events-none absolute top-6 -right-7 text-[#FF378F] drop-shadow-[0_0_8px_rgba(255,55,143,0.6)]"
          >
            <Heart className="w-5 h-5 fill-current" />
          </motion.div>

          <motion.div
            animate={prefersReduced ? undefined : { y: [4, -4, 4], rotate: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-10 -left-7 text-[#FF83B6]"
          >
            <Flower2 className="w-5 h-5" />
          </motion.div>
        </motion.div>

        {/* Exact Preserved Quote */}
        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mt-4 max-w-[330px] sm:max-w-sm text-[23px] sm:text-[26px] font-serif italic text-[#FFF0E5] leading-snug"
        >
          &ldquo;Some people make ordinary days feel a little special.&rdquo;
        </motion.h2>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="mt-2 text-sm sm:text-base text-[#E8C6E3] font-medium"
        >
          And I&apos;m glad we got to know each other.
        </motion.p>

        {/* Divider with Pink Heart */}
        <div className="my-4 flex w-44 items-center justify-center gap-2.5">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/65" />
          <Heart className="h-3 w-3 shrink-0 fill-current text-[#FF378F]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/65" />
        </div>

        {/* Unified Primary Pill Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-[342px]"
        >
          <button
            type="button"
            onClick={onNext}
            className="btn-romantic-primary group h-[56px] w-full inline-flex items-center justify-center gap-2 px-7 text-sm sm:text-base font-semibold rounded-full active:scale-[0.98] cursor-pointer"
          >
            <span>See What&apos;s Next</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
