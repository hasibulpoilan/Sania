"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { SURPRISE_CONFIG } from "@/config/surprise";
import WelcomeSection from "@/components/WelcomeSection";
import MilestoneSection from "@/components/MilestoneSection";
import PhotoSection from "@/components/PhotoSection";
import BouquetSection from "@/components/BouquetSection";
import LittleThingsSection from "@/components/LittleThingsSection";
import MatureMessageSection from "@/components/MatureMessageSection";
import QuizSection from "@/components/QuizSection";
import ThankYouSection from "@/components/ThankYouSection";
import FloatingParticles from "@/components/FloatingParticles";
import ProgressIndicator from "@/components/new-year/ProgressIndicator";

const CHAPTER_LABELS = [
  "Welcome",
  "30 Days",
  "Memory",
  "Roses",
  "Little Things",
  "For You",
  "Quiz",
  "Thank You",
];

export default function OneMonthExperience() {
  const [currentSection, setCurrentSection] = useState(0);

  const totalSections = 8;

  // Quietly warm photo and bouquet assets on Welcome screen for instant transitions
  useEffect(() => {
    [SURPRISE_CONFIG.photoUrl, SURPRISE_CONFIG.rosesUrl]
      .filter(Boolean)
      .forEach((src) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
      });
  }, []);

  const goToNext = () => {
    setCurrentSection((prev) => Math.min(prev + 1, totalSections - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReplay = () => {
    setCurrentSection(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center overflow-x-hidden bg-[#200B29] text-[#FFF0E5]">
      {/* Unified purple-plum atmospheric background */}
      <FloatingParticles />

      {/* Consistent translucent plum navigation bar (Home + Chapter progress) */}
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
            currentStep={currentSection}
            totalSteps={totalSections}
            label={CHAPTER_LABELS[currentSection]}
          />
        </div>

        <span className="pointer-events-auto rounded-full border border-[#A83C83]/70 bg-[#17071F]/80 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#F5DCA6] backdrop-blur-md">
          19 Nov
        </span>
      </header>

      {/* Multi-section surprise flow */}
      <div className="relative z-10 w-full">
        {currentSection === 0 && <WelcomeSection onOpenSurprise={goToNext} />}
        {currentSection === 1 && <MilestoneSection onNext={goToNext} />}
        {currentSection === 2 && <PhotoSection onNext={goToNext} />}
        {currentSection === 3 && <BouquetSection onNext={goToNext} />}
        {currentSection === 4 && <LittleThingsSection onNext={goToNext} />}
        {currentSection === 5 && <MatureMessageSection onNext={goToNext} />}
        {currentSection === 6 && <QuizSection onComplete={goToNext} />}
        {currentSection === 7 && <ThankYouSection onReplay={handleReplay} />}
      </div>
    </main>
  );
}
