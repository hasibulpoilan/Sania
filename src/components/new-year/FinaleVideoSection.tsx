"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Film, Play, Sparkles } from "lucide-react";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";
import ReplayButton from "./ReplayButton";

interface FinaleVideoSectionProps {
  onBack: () => void;
  onReplayAll: () => void;
}

export default function FinaleVideoSection({
  onBack,
  onReplayAll,
}: FinaleVideoSectionProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setNeedsTapToPlay(true);
      });
    }

    return () => {
      video.pause();
    };
  }, []);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setNeedsTapToPlay(false);
    void video.play().catch(() => {
      setNeedsTapToPlay(true);
    });
  };

  const handleBack = () => {
    videoRef.current?.pause();
    onBack();
  };

  const handleReplay = () => {
    videoRef.current?.pause();
    onReplayAll();
  };

  return (
    <section className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 sm:px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        {/* Eyebrow Pill with Flanking Lines */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex w-full max-w-xs items-center justify-center gap-3"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#FF83B6]/60" />
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#32103D]/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.22)] backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#F5DCA6]" />
            <span>{NEW_YEAR_CONTENT.finaleVideo.eyebrow}</span>
            <Film className="h-3 w-3 text-[#FF83B6]" />
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#FF83B6]/60" />
        </motion.div>

        {/* Clean Dedicated Video Card (only this video + its own audio play here) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-[360px] sm:max-w-[400px] overflow-hidden rounded-[28px] border-[1.5px] border-[#FF83B6]/85 bg-[#17071F] shadow-[0_0_32px_rgba(255,55,143,0.4),0_24px_60px_rgba(23,7,31,0.85)]"
        >
          <video
            ref={videoRef}
            src={NEW_YEAR_CONTENT.assets.finaleVideo}
            playsInline
            controls
            autoPlay
            preload="auto"
            onPlay={() => setNeedsTapToPlay(false)}
            className="block max-h-[66dvh] w-full bg-[#17071F] object-contain"
          />

          {needsTapToPlay && (
            <button
              type="button"
              onClick={handleManualPlay}
              className="btn-romantic-primary absolute inset-0 m-auto flex h-14 w-56 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold shadow-2xl cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Tap to Play Video</span>
            </button>
          )}
        </motion.div>

        {/* Minimal Navigation Below Video */}
        <div className="mt-6 flex w-full max-w-[360px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="btn-romantic-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs sm:text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#FF83B6] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <ReplayButton
            onReplay={handleReplay}
            label={NEW_YEAR_CONTENT.finaleVideo.replayLabel}
          />
        </div>
      </div>
    </section>
  );
}
