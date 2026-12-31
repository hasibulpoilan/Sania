"use client";

import React, { useEffect, useState } from "react";
import { QuizAnswers } from "@/types/quiz";
import { Heart, Sparkles, RefreshCw, Calendar, CheckCircle2, MessageSquare, Star } from "lucide-react";
import Link from "next/link";
import FloatingParticles from "@/components/FloatingParticles";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<QuizAnswers[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/submit-review");
      const json = await res.json();
      if (json.success && json.data) {
        setReviews(json.data);
      }
    } catch (e) {
      console.error("Failed to load reviews:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch("/api/submit-review");
        const json = await res.json();
        if (active && json.success && json.data) {
          setReviews(json.data);
        }
      } catch (e) {
        console.error("Failed to load reviews:", e);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#200B29] text-[#FFF0E5] py-10 px-4 sm:px-6">
      <FloatingParticles />

      <div className="relative z-20 max-w-3xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-[#A83C83]/50 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#32103D]/90 border border-[#A83C83] text-[#F5DCA6] text-xs font-semibold mb-2.5 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#FF83B6]" />
              <span>Admin Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#FFF0E5] font-bold">
              Sania&apos;s Review Submissions 💌
            </h1>
            <p className="text-xs sm:text-sm text-[#E8C6E3] mt-1">
              All responses submitted by Sania are permanently stored here.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchReviews}
              className="btn-romantic-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold active:scale-95 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <Link
              href="/"
              className="btn-romantic-secondary inline-flex items-center gap-1 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium"
            >
              <span>View Site</span>
            </Link>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-[#E8C6E3]">
            <div className="w-10 h-10 border-4 border-[#A83C83] border-t-[#FF378F] rounded-full animate-spin mb-4" />
            <p className="text-sm font-medium">Checking for responses...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="glass-panel-elevated p-10 rounded-[28px] text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#200B29] border border-[#A83C83] flex items-center justify-center text-[#FF378F] mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-serif font-semibold text-[#FFF0E5] mb-1">
              No Submissions Yet
            </h2>
            <p className="text-xs sm:text-sm text-[#E8C6E3] max-w-sm mb-5">
              As soon as Sania finishes the game and taps &ldquo;Complete My Review ❤️&rdquo;, her ratings and answers will appear here!
            </p>
            <button
              type="button"
              onClick={fetchReviews}
              className="btn-romantic-secondary px-5 py-2 rounded-full text-xs font-medium cursor-pointer"
            >
              Check Again
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {reviews.map((rev, index) => (
              <div
                key={index}
                className="glass-panel-elevated p-6 sm:p-8 rounded-[28px]"
              >
                {/* Header of review */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#A83C83]/45 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full btn-romantic-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
                      #{reviews.length - index}
                    </span>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base text-[#FFF0E5]">
                        Submission #{reviews.length - index}
                      </h3>
                      <p className="text-[11px] text-[#E8C6E3]/80 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#FF83B6]" />
                        <span>{rev.submittedAt || "Recently submitted"}</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-[#200B29] text-[#F5DCA6] text-xs font-medium border border-[#A83C83] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF378F]" />
                    <span>Completed</span>
                  </span>
                </div>

                {/* PART A: Personality Ratings */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5DCA6] mb-3 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-[#FF378F]" />
                    <span>Part A: Personality Ratings (Out of 10)</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {Object.entries(rev.personality || {}).map(([key, val]) => (
                      <div
                        key={key}
                        className="p-3 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60 flex flex-col justify-between"
                      >
                        <span className="text-[11px] text-[#E8C6E3] capitalize">
                          {key}
                        </span>
                        <span className="text-lg font-bold text-[#FF83B6] mt-1">
                          {val !== null ? `${val} / 10` : "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PART B: Memories */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5DCA6] mb-3 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#FF83B6]" />
                    <span>Part B: Conversation Memories</span>
                  </h4>
                  <div className="space-y-2">
                    <div className="p-3.5 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                      <span className="text-[#E8C6E3] font-medium">What do I enjoy more?</span>
                      <span className="font-bold text-[#FF83B6]">{rev.memories?.enjoysMore || "—"}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                      <span className="text-[#E8C6E3] font-medium">What do you think I value most?</span>
                      <span className="font-bold text-[#FF83B6]">{rev.memories?.valuesMost || "—"}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                      <span className="text-[#E8C6E3] font-medium">One thing I should improve?</span>
                      <span className="font-bold text-[#FF83B6]">{rev.memories?.improveOneThing || "—"}</span>
                    </div>
                  </div>
                </div>

                {/* PART C: Personal Ratings */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5DCA6] mb-3 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#FF378F]" />
                    <span>Part C: Personal Connection Ratings</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="p-3.5 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60">
                      <p className="text-[11px] text-[#E8C6E3]">Enjoy talking to me:</p>
                      <p className="text-xl font-bold text-[#FF83B6] mt-0.5">
                        {rev.personalRatings?.enjoyTalking ?? "—"} / 10
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60">
                      <p className="text-[11px] text-[#E8C6E3]">Comfortable being self:</p>
                      <p className="text-xl font-bold text-[#FF83B6] mt-0.5">
                        {rev.personalRatings?.comfortableBeingSelf ?? "—"} / 10
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#200B29]/85 border border-[#A83C83]/60">
                      <p className="text-[11px] text-[#E8C6E3]">Conversations so far:</p>
                      <p className="text-xl font-bold text-[#FF83B6] mt-0.5">
                        {rev.personalRatings?.conversationsSoFar ?? "—"} / 10
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
