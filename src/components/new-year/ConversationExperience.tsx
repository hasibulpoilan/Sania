"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MessageCircleHeart } from "lucide-react";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";

interface ConversationExperienceProps {
  onBack: () => void;
  onContinue: () => void;
}

export default function ConversationExperience({
  onBack,
  onContinue,
}: ConversationExperienceProps) {
  const prefersReduced = useReducedMotion();
  // Purely local ephemeral UI feedback — intentionally never stored in localStorage or any database
  const [selectedResponses, setSelectedResponses] = useState<Record<string, string>>({});

  const selectChoice = (questionId: string, choice: string) => {
    setSelectedResponses((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === choice ? "" : choice,
    }));
  };

  return (
    <section className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 sm:px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#A83C83] bg-[#32103D]/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F5DCA6] backdrop-blur-md"
        >
          <MessageCircleHeart className="h-3.5 w-3.5 text-[#FF83B6]" />
          <span>{NEW_YEAR_CONTENT.conversation.eyebrow}</span>
        </motion.div>

        <motion.h2
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF0E5]"
        >
          {NEW_YEAR_CONTENT.conversation.title}
        </motion.h2>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 space-y-0.5 text-sm sm:text-base text-[#E8C6E3] font-light"
        >
          <p>{NEW_YEAR_CONTENT.conversation.introLines[0]}</p>
          <p className="text-[#FF83B6] font-normal">
            {NEW_YEAR_CONTENT.conversation.introLines[1]}
          </p>
        </motion.div>

        {/* Two Calm Separate Question Cards */}
        <div className="mt-7 w-full space-y-4 text-left">
          {NEW_YEAR_CONTENT.conversation.questions.map((q, index) => {
            const chosen = selectedResponses[q.id];
            return (
              <motion.div
                key={q.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 + index * 0.12 }}
                className="rounded-[26px] border-[1.5px] border-[#A83C83] bg-[#32103D]/88 p-5 sm:p-6 shadow-[0_18px_45px_rgba(23,7,31,0.7)] backdrop-blur-xl"
              >
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5DCA6]">
                  {q.label}
                </span>
                <p className="mt-2 font-serif text-lg sm:text-xl leading-snug text-[#FFF0E5]">
                  {q.prompt}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {q.choices.map((choice) => {
                    const isActive = chosen === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => selectChoice(q.id, choice)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF83B6] ${
                          isActive
                            ? "btn-romantic-primary shadow-sm"
                            : "border border-[#A83C83] bg-[#200B29]/75 text-[#E8C6E3] hover:border-[#FF83B6]"
                        }`}
                      >
                        {isActive && <Check className="h-3.5 w-3.5" />}
                        <span>{choice}</span>
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <motion.p
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-xs italic leading-relaxed text-[#FF83B6]"
                  >
                    {q.confirmation}
                  </motion.p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Gentle Note */}
        <div className="mt-6 space-y-1 text-xs sm:text-sm italic text-[#E8C6E3]/80">
          {NEW_YEAR_CONTENT.conversation.gentleLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* Navigation (never blocked by compulsory answer) */}
        <div className="mt-7 flex w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-romantic-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs sm:text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#FF83B6] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="btn-romantic-primary group flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#FF83B6] active:scale-[0.98] cursor-pointer"
          >
            <span>{NEW_YEAR_CONTENT.conversation.continueLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
