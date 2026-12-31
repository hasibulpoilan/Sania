"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, Heart, Sparkles } from "lucide-react";
import FloatingParticles from "@/components/FloatingParticles";
import { SURPRISE_CONFIG } from "@/config/surprise";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";

export default function HomePortalPage() {
  const prefersReduced = useReducedMotion();

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-4 sm:px-6 py-12 pb-[calc(3rem+env(safe-area-inset-bottom))]">
      {/* Unified purple-plum floating atmosphere */}
      <FloatingParticles />

      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Top Eyebrow Capsule */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A83C83] bg-[#32103D]/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFF0E5] shadow-[0_0_20px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Heart className="h-3.5 w-3.5 fill-current text-[#FF378F]" />
            <span>For Sania Naz</span>
            <Sparkles className="h-3.5 w-3.5 text-[#F5DCA6]" />
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#FFF0E5] drop-shadow-[0_4px_20px_rgba(255,55,143,0.25)]"
        >
          Little{" "}
          <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
            Chapters
          </span>{" "}
          for You
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#E8C6E3]"
        >
          Two little surprises kept in one place — choose a chapter whenever you feel like smiling.
        </motion.p>

        {/* Two Dedicated Surprise Cards: 1 Month & Happy New Year 2027 */}
        <div className="mt-9 grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Card 1: Preserved 1-Month Celebration */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            <Link
              href="/one-month"
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border-[1.5px] border-[#A83C83] bg-[#32103D]/88 text-left shadow-[0_22px_55px_rgba(23,7,31,0.75),0_0_26px_rgba(255,55,143,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FF83B6] hover:shadow-[0_26px_65px_rgba(23,7,31,0.85),0_0_34px_rgba(255,55,143,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF83B6]"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#17071F]">
                <Image
                  src={SURPRISE_CONFIG.photoUrl}
                  alt="Sania holding red roses"
                  fill
                  preload={true}
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#32103D] via-[#32103D]/25 to-transparent" />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#17071F]/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F5DCA6] shadow-sm backdrop-blur-md">
                  <Calendar className="h-3 w-3 text-[#FF83B6]" />
                  19 November
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#FFF0E5] transition-colors group-hover:text-[#FF83B6]">
                    One Month of Knowing You
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#E8C6E3]">
                    Our first chapter — three roses, little memories, and the personality rating game.
                  </p>
                </div>

                <div className="btn-romantic-primary mt-6 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full px-5 text-xs sm:text-sm font-semibold">
                  <span>Open 1-Month Surprise</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Brand New Happy New Year 2027 Cinematic Experience */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
          >
            <Link
              href="/new-year"
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border-[1.5px] border-[#A83C83] bg-[#32103D]/88 text-left shadow-[0_22px_55px_rgba(23,7,31,0.75),0_0_26px_rgba(201,29,119,0.22)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FF83B6] hover:shadow-[0_26px_65px_rgba(23,7,31,0.85),0_0_34px_rgba(255,55,143,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF83B6]"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#17071F]">
                <Image
                  src={NEW_YEAR_CONTENT.assets.heroPortrait}
                  alt="Sania Naz Happy New Year 2027 surprise"
                  fill
                  preload={true}
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#32103D] via-[#32103D]/25 to-transparent" />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#17071F]/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F5DCA6] shadow-sm backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-[#F5DCA6]" />
                  Midnight 2027
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#FFF0E5] transition-colors group-hover:text-[#FF83B6]">
                    Happy New Year 2027 ✨
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#E8C6E3]">
                    A midnight surprise for Naz — particle portrait, little things I remember, and our first moment of 2027.
                  </p>
                </div>

                <div className="btn-romantic-primary mt-6 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full px-5 text-xs sm:text-sm font-semibold">
                  <span>Open New Year Surprise</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
