"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <div className="pointer-events-auto">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause background song" : "Play background song"}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF83B6] ${
          isPlaying
            ? "border-[#FF83B6]/75 bg-[#32103D]/85 text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.3)] hover:border-[#FF83B6]"
            : "border-[#A83C83] bg-[#17071F]/80 text-[#E8C6E3] shadow-[0_0_12px_rgba(255,55,143,0.16)] hover:border-[#FF83B6]"
        }`}
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-3.5 w-3.5 text-[#FF83B6]" />
            <span className="tracking-wide text-[#FFF0E5]">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-[#FF378F]" />
            <span className="tracking-wide text-[#E8C6E3]">Play Music</span>
          </>
        )}
      </button>
    </div>
  );
}
