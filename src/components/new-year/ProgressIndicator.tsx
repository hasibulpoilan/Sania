"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  label?: string;
}

export default function ProgressIndicator({
  currentStep,
  totalSteps,
  label,
}: ProgressIndicatorProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-[#A83C83] bg-[#17071F]/80 px-3 py-2 backdrop-blur-md shadow-[0_0_16px_rgba(255,55,143,0.18)]"
      role="status"
      aria-label={`Step ${currentStep + 1} of ${totalSteps}${label ? `: ${label}` : ""}`}
    >
      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const active = idx === currentStep;
          const completed = idx < currentStep;
          return active ? (
            <motion.span
              key={idx}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      opacity: [0.85, 1, 0.85],
                      boxShadow: [
                        "0 0 8px rgba(255,55,143,0.65)",
                        "0 0 15px rgba(255,131,182,0.95)",
                        "0 0 8px rgba(255,55,143,0.65)",
                      ],
                    }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-7 rounded-full bg-gradient-to-r from-[#FFF0E5] via-[#FF83B6] to-[#FF378F] transition-all duration-500"
            />
          ) : (
            <span
              key={idx}
              className={`h-2 w-2 rounded-full transition-all duration-500 ${
                completed ? "bg-[#FF83B6]/80" : "bg-[#A83C83]/50"
              }`}
            />
          );
        })}
      </div>
      {label && (
        <span className="hidden sm:inline pl-1 text-[11px] font-medium tracking-wider uppercase text-[#E8C6E3]">
          {label}
        </span>
      )}
    </div>
  );
}
