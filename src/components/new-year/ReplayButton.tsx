"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

interface ReplayButtonProps {
  onReplay: () => void;
  label?: string;
}

export default function ReplayButton({
  onReplay,
  label = "Replay Our Moment",
}: ReplayButtonProps) {
  return (
    <button
      type="button"
      onClick={onReplay}
      className="btn-romantic-secondary group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide shadow-[0_10px_30px_rgba(23,7,31,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF83B6] active:scale-95 cursor-pointer"
    >
      <RotateCcw className="h-4 w-4 text-[#F5DCA6] transition-transform duration-500 group-hover:-rotate-180" />
      <span>{label}</span>
    </button>
  );
}
