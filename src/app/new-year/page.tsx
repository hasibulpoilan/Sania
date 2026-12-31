"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Film, Home } from "lucide-react";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";
import MidnightAtmosphere from "@/components/new-year/MidnightAtmosphere";
import MusicToggle from "@/components/new-year/MusicToggle";
import { useBackgroundMusic } from "@/components/new-year/useBackgroundMusic";
import ProgressIndicator from "@/components/new-year/ProgressIndicator";
import OpeningScreen from "@/components/new-year/OpeningScreen";
import ParticlePortrait from "@/components/new-year/ParticlePortrait";
import LittleThingsExperience from "@/components/new-year/LittleThingsExperience";
import PromisesExperience from "@/components/new-year/PromisesExperience";
import ConversationExperience from "@/components/new-year/ConversationExperience";
import NewYearFinale from "@/components/new-year/NewYearFinale";
import FinaleVideoSection from "@/components/new-year/FinaleVideoSection";

const SCREEN_LABELS = [
  "Before Midnight",
  "Favorite Part",
  "Little Things",
  "Promises",
  "Conversation",
  "2027",
  "Video",
];

export default function NewYearPage() {
  const [screen, setScreen] = useState(0);
  const [littleThingsSlide, setLittleThingsSlide] = useState(0);
  const [returnToCelebration, setReturnToCelebration] = useState(false);
  const videoPrefetchedRef = useRef(false);

  const isVideoSection = screen === 6;
  const { audioRef, isPlaying, toggleMusic, musicUrl } = useBackgroundMusic({
    pausedByVideo: isVideoSection,
  });

  // Stage background preloading so every photo opens instantly across chapters
  useEffect(() => {
    const heroImg = new window.Image();
    heroImg.decoding = "async";
    heroImg.src = NEW_YEAR_CONTENT.assets.heroPortrait;

    const timer = window.setTimeout(() => {
      const urls = new Set<string>([
        NEW_YEAR_CONTENT.assets.funnyFinalePhoto,
        ...NEW_YEAR_CONTENT.littleThings.slideMoments.galleryPhotos.map((p) => p.src),
        ...NEW_YEAR_CONTENT.assets.collagePhotos.map((p) => p.src),
      ]);
      urls.forEach((src) => {
        if (src === NEW_YEAR_CONTENT.assets.heroPortrait) return;
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
      });
    }, 450);

    return () => window.clearTimeout(timer);
  }, []);

  // Warm the compressed +faststart finale video quietly once the visitor reaches Screen 3+
  useEffect(() => {
    if (screen < 2 || videoPrefetchedRef.current) return;
    videoPrefetchedRef.current = true;
    const controller = new AbortController();
    void fetch(NEW_YEAR_CONTENT.assets.finaleVideo, {
      signal: controller.signal,
    }).catch(() => {});
  }, [screen]);

  const goToScreen = (next: number) => {
    if (next !== 5) {
      setReturnToCelebration(false);
    }
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReplayAll = () => {
    setLittleThingsSlide(0);
    setReturnToCelebration(false);
    goToScreen(0);
  };

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#200B29] text-[#FFF0E5]">
      {/* Persistent background audio across all chapters before final video; silenced when video plays */}
      {musicUrl ? (
        <audio ref={audioRef} src={musicUrl} loop preload="metadata" />
      ) : null}

      {/* Unified purple-plum atmospheric background, golden motes & rose petals */}
      <MidnightAtmosphere />

      {/* Fixed Minimal Top Controls (safe-area aware) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto flex w-full max-w-md items-center justify-between px-4 sm:px-5 pt-[calc(0.85rem+env(safe-area-inset-top))]">
        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            href="/"
            aria-label="Return to Chapters Home"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A83C83] bg-[#17071F]/80 text-[#FFF0E5] shadow-[0_0_16px_rgba(255,55,143,0.22)] backdrop-blur-md transition hover:border-[#FF83B6] focus-visible:outline-2 focus-visible:outline-[#FF83B6]"
          >
            <Home className="h-4 w-4" />
          </Link>
          <ProgressIndicator
            currentStep={screen}
            totalSteps={7}
            label={SCREEN_LABELS[screen]}
          />
        </div>

        {isVideoSection ? (
          <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#17071F]/85 px-3.5 py-2 text-xs font-medium text-[#F5DCA6] backdrop-blur-md shadow-[0_0_12px_rgba(255,55,143,0.16)]">
            <Film className="h-3.5 w-3.5 text-[#FF83B6]" />
            <span>Video Audio</span>
          </div>
        ) : (
          <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />
        )}
      </header>

      {/* Screen 1: Opening */}
      {screen === 0 && (
        <OpeningScreen
          onOpen={() => goToScreen(1)}
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleMusic}
        />
      )}

      {/* Screen 2: Pure-Text Word Portrait + Chand Shayari */}
      {screen === 1 && <ParticlePortrait onContinue={() => goToScreen(2)} />}

      {/* Screen 3: Little Things About You */}
      {screen === 2 && (
        <LittleThingsExperience
          currentSlideIndex={littleThingsSlide}
          onSlideChange={(idx) => setLittleThingsSlide(idx)}
          onBackToPortrait={() => goToScreen(1)}
          onContinue={() => goToScreen(3)}
        />
      )}

      {/* Screen 4: Confession & Promises */}
      {screen === 3 && (
        <PromisesExperience
          onBack={() => goToScreen(2)}
          onContinue={() => goToScreen(4)}
        />
      )}

      {/* Screen 5: Our Little Conversation */}
      {screen === 4 && (
        <ConversationExperience
          onBack={() => goToScreen(3)}
          onContinue={() => goToScreen(5)}
        />
      )}

      {/* Screen 6: Thank You 2026 -> Collage Final Question -> Celebration */}
      {screen === 5 && (
        <NewYearFinale
          initialCelebrating={returnToCelebration}
          onBack={() => {
            setReturnToCelebration(false);
            goToScreen(4);
          }}
          onContinueToVideo={() => {
            audioRef.current?.pause();
            goToScreen(6);
          }}
        />
      )}

      {/* Screen 7 (Very Last Section): Only this video & its own audio */}
      {screen === 6 && (
        <FinaleVideoSection
          onBack={() => {
            setReturnToCelebration(true);
            setScreen(5);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onReplayAll={handleReplayAll}
        />
      )}
    </main>
  );
}
