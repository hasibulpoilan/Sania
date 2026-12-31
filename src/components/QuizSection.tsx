"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  QuizAnswers,
  initialQuizAnswers,
} from "@/types/quiz";
import { saveQuizDraft, loadQuizDraft, submitQuizAnswers } from "@/utils/storage";
import confetti from "canvas-confetti";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  Check,
  Send,
} from "lucide-react";

interface QuizSectionProps {
  onComplete: () => void;
}

// 7 Personality Questions
const personalityQuestions: { key: keyof QuizAnswers["personality"]; text: string }[] = [
  { key: "honest", text: "How honest do you think I am?" },
  { key: "patient", text: "How patient am I?" },
  { key: "confident", text: "How confident do I seem?" },
  { key: "shy", text: "How shy do you think I am?" },
  { key: "caring", text: "How caring am I?" },
  { key: "understanding", text: "How good am I at understanding your feelings?" },
  { key: "comfortable", text: "How comfortable do you feel talking to me?" },
];

// 3 Multiple Choice Questions
const memoryQuestions = [
  {
    key: "enjoysMore" as const,
    question: "What do I enjoy more?",
    options: [
      "Talking about technology",
      "Knowing about your day",
      "Making you smile",
      "All of these",
    ],
  },
  {
    key: "valuesMost" as const,
    question: "What do you think I value most in a connection?",
    options: ["Honesty", "Trust", "Understanding", "All of these"],
  },
  {
    key: "improveOneThing" as const,
    question: "What is one thing you think I should improve?",
    options: [
      "Being less overthinking",
      "Being more patient",
      "Being more confident",
      "Nothing, I'm perfect! 😂",
    ],
  },
];

// 3 Special Personal Questions
const personalRatingQuestions: { key: keyof QuizAnswers["personalRatings"]; text: string }[] = [
  { key: "enjoyTalking", text: "How much do you enjoy talking to me?" },
  { key: "comfortableBeingSelf", text: "How comfortable are you being yourself around me?" },
  { key: "conversationsSoFar", text: "How would you rate our conversations so far?" },
];

export default function QuizSection({ onComplete }: QuizSectionProps) {
  const prefersReduced = useReducedMotion();
  const [answers, setAnswers] = useState<QuizAnswers>(initialQuizAnswers);
  const [currentStep, setCurrentStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const draft = loadQuizDraft();
      if (draft) {
        setAnswers((prev) => ({
          ...prev,
          ...draft,
          personality: {
            ...prev.personality,
            ...(draft.personality || {}),
          },
          memories: {
            ...prev.memories,
            ...(draft.memories || {}),
          },
          personalRatings: {
            ...prev.personalRatings,
            ...(draft.personalRatings || {}),
          },
        }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const updateAnswers = (newAnswers: QuizAnswers) => {
    setAnswers(newAnswers);
    saveQuizDraft(newAnswers);
    setErrorMessage(null);
  };

  const totalQuestions = 13;

  const isCurrentStepValid = (): boolean => {
    if (currentStep === 0) return true;

    if (currentStep >= 1 && currentStep <= 7) {
      const qIndex = currentStep - 1;
      const key = personalityQuestions[qIndex].key;
      return answers.personality[key] !== null;
    }

    if (currentStep >= 8 && currentStep <= 10) {
      const qIndex = currentStep - 8;
      const key = memoryQuestions[qIndex].key;
      return answers.memories[key] !== null;
    }

    if (currentStep >= 11 && currentStep <= 13) {
      const qIndex = currentStep - 11;
      const key = personalRatingQuestions[qIndex].key;
      return answers.personalRatings[key] !== null;
    }

    return true;
  };

  const handleNext = () => {
    if (!isCurrentStepValid()) {
      setErrorMessage("Please select an answer to continue! 😊");
      return;
    }
    setErrorMessage(null);
    if (currentStep < totalQuestions) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setErrorMessage(null);
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!isCurrentStepValid()) {
      setErrorMessage("Please select an answer before submitting! 😊");
      return;
    }

    const hasUnansweredPartA = Object.values(answers.personality).some((v) => v === null);
    const hasUnansweredPartB = Object.values(answers.memories).some((v) => v === null);
    const hasUnansweredPartC = Object.values(answers.personalRatings).some((v) => v === null);

    if (hasUnansweredPartA || hasUnansweredPartB || hasUnansweredPartC) {
      setErrorMessage("Please complete all ratings before submitting! ❤️");
      return;
    }

    setIsSubmitting(true);
    await submitQuizAnswers(answers);

    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.5 },
      colors: ["#FF378F", "#FF83B6", "#F5DCA6", "#C91D77", "#842AA5"],
      disableForReducedMotion: true,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      onComplete();
    }, 1000);
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-5 pt-[calc(4.4rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-hidden">
      <div className="relative z-20 max-w-lg w-full flex flex-col items-center">
        {/* Top Header */}
        <div className="text-center mb-5 w-full">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#32103D]/85 border border-[#A83C83] text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFF0E5] shadow-[0_0_18px_rgba(255,55,143,0.2)] mb-3 backdrop-blur-md">
            <Heart className="w-3.5 h-3.5 text-[#FF378F] fill-current" />
            <span>Interactive Game</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#FFF0E5] font-bold mb-1">
            How Well Do You{" "}
            <span className="bg-gradient-to-r from-[#FF83B6] via-[#FF378F] to-[#F5DCA6] bg-clip-text text-transparent">
              Know Me?
            </span>{" "}
            💜
          </h2>

          {currentStep > 0 && (
            <div className="mt-1.5 flex items-center justify-center gap-2 text-xs text-[#F5DCA6] font-medium tracking-wide">
              <span>
                Question {currentStep} of {totalQuestions}
              </span>
            </div>
          )}
        </div>

        {/* Dynamic Unified Plum Card Container */}
        <div className="w-full glass-panel-elevated p-5 sm:p-8 rounded-[30px] min-h-[360px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {/* STEP 0: INTRO SCREEN */}
            {currentStep === 0 && (
              <motion.div
                key="step-0"
                initial={prefersReduced ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center text-center py-4 my-auto"
              >
                <div className="w-16 h-16 rounded-full bg-[#200B29] border border-[#A83C83] flex items-center justify-center text-[#F5DCA6] mb-4 shadow-[0_0_20px_rgba(255,55,143,0.28)]">
                  <Sparkles className="w-8 h-8 text-[#F5DCA6]" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-serif text-[#FFF0E5] font-bold mb-2">
                  Okay Sania! Before you leave, there&apos;s one last little game for you. 😄
                </h3>
                <p className="text-xs sm:text-sm text-[#E8C6E3] leading-relaxed mb-4 max-w-sm">
                  We&apos;ve spent some time talking to each other. Now I&apos;m curious to know how you see me!
                </p>
                <p className="text-xs font-semibold text-[#F5DCA6] bg-[#200B29]/90 px-4 py-1.5 rounded-full border border-[#A83C83]">
                  Rate me honestly. No right or wrong answers!
                </p>

                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="btn-romantic-primary mt-6 h-[54px] w-full max-w-xs rounded-full font-semibold active:scale-[0.98] cursor-pointer text-sm sm:text-base"
                >
                  Start the Rating Game ✨
                </button>
              </motion.div>
            )}

            {/* STEP 1 - 7: PART A (PERSONALITY RATINGS) */}
            {currentStep >= 1 && currentStep <= 7 && (
              <motion.div
                key={`step-${currentStep}`}
                initial={prefersReduced ? false : { opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-center my-auto"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#200B29] border border-[#A83C83] text-[#FF83B6]">
                    Part A: Personality
                  </span>
                  <span className="text-[11px] text-[#E8C6E3] font-medium">
                    Question {currentStep} / 7
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif text-[#FFF0E5] font-semibold mb-4 leading-snug">
                  {currentStep}. {personalityQuestions[currentStep - 1].text}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#E8C6E3] px-1 font-medium">
                    <span>1 = Not much</span>
                    <span>5 = Average</span>
                    <span>10 = Absolutely</span>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((val) => {
                      const qKey = personalityQuestions[currentStep - 1].key;
                      const selectedVal = answers.personality[qKey];
                      const isSelected = selectedVal === val;

                      return (
                        <button
                          type="button"
                          key={val}
                          onClick={() => {
                            updateAnswers({
                              ...answers,
                              personality: {
                                ...answers.personality,
                                [qKey]: val,
                              },
                            });
                          }}
                          className={`h-11 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center cursor-pointer ${
                            isSelected
                              ? "btn-romantic-primary scale-105"
                              : "bg-[#200B29]/85 hover:border-[#FF83B6] text-[#FFF0E5] border border-[#A83C83]/75"
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 p-3 rounded-2xl bg-[#200B29]/80 border border-[#A83C83]/60 flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#E8C6E3]">Selected Score:</span>
                    <span className="font-bold text-base text-[#F5DCA6]">
                      {answers.personality[personalityQuestions[currentStep - 1].key] !== null
                        ? `${answers.personality[personalityQuestions[currentStep - 1].key]} / 10`
                        : "Tap a number above"}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 8 - 10: PART B (CONVERSATION MEMORIES) */}
            {currentStep >= 8 && currentStep <= 10 && (
              <motion.div
                key={`step-${currentStep}`}
                initial={prefersReduced ? false : { opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-center my-auto"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#200B29] border border-[#A83C83] text-[#F5DCA6]">
                    Part B: Conversation Memories
                  </span>
                  <span className="text-[11px] text-[#E8C6E3] font-medium">
                    Question {currentStep - 7} / 3
                  </span>
                </div>

                <h3 className="text-base sm:text-xl font-serif text-[#FFF0E5] font-semibold mb-4 leading-snug">
                  {memoryQuestions[currentStep - 8].question}
                </h3>

                <div className="space-y-2.5">
                  {memoryQuestions[currentStep - 8].options.map((option) => {
                    const qKey = memoryQuestions[currentStep - 8].key;
                    const isSelected = answers.memories[qKey] === option;

                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() => {
                          updateAnswers({
                            ...answers,
                            memories: {
                              ...answers.memories,
                              [qKey]: option,
                            },
                          });
                        }}
                        className={`w-full p-3.5 rounded-2xl text-left text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? "btn-romantic-primary"
                            : "bg-[#200B29]/85 hover:border-[#FF83B6] text-[#FFF0E5] border border-[#A83C83]/70"
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 text-white" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 11 - 13: PART C (PERSONAL RATINGS) */}
            {currentStep >= 11 && currentStep <= 13 && (
              <motion.div
                key={`step-${currentStep}`}
                initial={prefersReduced ? false : { opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-center my-auto"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#200B29] border border-[#A83C83] text-[#FF83B6]">
                    Part C: Personal Ratings
                  </span>
                  <span className="text-[11px] text-[#E8C6E3] font-medium">
                    Question {currentStep - 10} / 3
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#200B29]/90 via-[#300C3D]/90 to-[#200B29]/90 border border-[#FF83B6]/45 mb-4">
                  <h3 className="text-base sm:text-lg font-serif text-[#FFF0E5] font-semibold leading-snug">
                    {personalRatingQuestions[currentStep - 11].text}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#E8C6E3] px-1 font-medium">
                    <span>1 = Minimal</span>
                    <span>5 = Good</span>
                    <span>10 = The Best!</span>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((val) => {
                      const qKey = personalRatingQuestions[currentStep - 11].key;
                      const isSelected = answers.personalRatings[qKey] === val;

                      return (
                        <button
                          type="button"
                          key={val}
                          onClick={() => {
                            updateAnswers({
                              ...answers,
                              personalRatings: {
                                ...answers.personalRatings,
                                [qKey]: val,
                              },
                            });
                          }}
                          className={`h-11 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center cursor-pointer ${
                            isSelected
                              ? "btn-romantic-primary scale-105"
                              : "bg-[#200B29]/85 hover:border-[#FF83B6] text-[#FFF0E5] border border-[#A83C83]/75"
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 p-3 rounded-2xl bg-[#200B29]/80 border border-[#A83C83]/60 flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#E8C6E3]">Your Rating:</span>
                    <span className="font-bold text-base text-[#FF83B6]">
                      {answers.personalRatings[personalRatingQuestions[currentStep - 11].key] !== null
                        ? `${answers.personalRatings[personalRatingQuestions[currentStep - 11].key]} / 10`
                        : "Tap to rate"}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Message */}
          {errorMessage && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-center font-medium text-[#FFF0E5] bg-[#200B29] py-2 px-3 rounded-xl mt-3 border border-[#FF378F]"
            >
              {errorMessage}
            </motion.p>
          )}

          {/* Navigation Controls */}
          {currentStep > 0 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#A83C83]/45 gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="btn-romantic-secondary inline-flex items-center gap-1 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-full cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {currentStep < totalQuestions ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-romantic-primary inline-flex items-center gap-1.5 px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-full cursor-pointer active:scale-95"
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="btn-romantic-primary inline-flex items-center gap-2 px-7 py-3 text-xs sm:text-sm font-semibold rounded-full cursor-pointer active:scale-95 disabled:opacity-70"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Submitting..." : "Complete My Review ❤️"}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
