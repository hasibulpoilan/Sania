"use client";

import React, { useId } from "react";

export function DecorativePinkRose({ className }: { className?: string }) {
  const uid = useId();
  const petalOuter = `${uid}-outer`;
  const petalMid = `${uid}-mid`;
  const petalCore = `${uid}-core`;
  const leafGrad = `${uid}-leaf`;

  return (
    <svg
      viewBox="0 0 110 110"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={petalOuter} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FF7EB9" />
          <stop offset="60%" stopColor="#E9166C" />
          <stop offset="100%" stopColor="#6B0536" />
        </radialGradient>
        <radialGradient id={petalMid} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#FFA5CF" />
          <stop offset="55%" stopColor="#FF267D" />
          <stop offset="100%" stopColor="#940B49" />
        </radialGradient>
        <radialGradient id={petalCore} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#FFD2E7" />
          <stop offset="50%" stopColor="#FF4F98" />
          <stop offset="100%" stopColor="#B80D58" />
        </radialGradient>
        <linearGradient id={leafGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8E547A" />
          <stop offset="100%" stopColor="#3B1434" />
        </linearGradient>
      </defs>

      {/* Plum-Tinted Leaves */}
      <path
        d="M42 48 C28 32, 22 18, 34 12 C44 20, 48 34, 46 48 Z"
        fill={`url(#${leafGrad})`}
        opacity="0.9"
      />
      <path
        d="M36 58 C18 54, 8 44, 12 34 C24 38, 34 46, 40 56 Z"
        fill={`url(#${leafGrad})`}
        opacity="0.85"
      />
      <path
        d="M66 64 C82 68, 94 78, 90 88 C78 86, 68 76, 62 66 Z"
        fill={`url(#${leafGrad})`}
        opacity="0.88"
      />
      <path
        d="M48 72 C42 88, 32 98, 22 94 C26 82, 36 74, 46 70 Z"
        fill={`url(#${leafGrad})`}
        opacity="0.82"
      />

      {/* Outer Rose Petals */}
      <circle cx="52" cy="56" r="24" fill={`url(#${petalOuter})`} />
      <path
        d="M30 52 C26 38, 42 28, 54 36 C46 44, 38 50, 30 52 Z"
        fill={`url(#${petalOuter})`}
      />
      <path
        d="M74 48 C80 60, 68 76, 54 76 C62 66, 68 58, 74 48 Z"
        fill={`url(#${petalOuter})`}
      />

      {/* Middle Layered Petals */}
      <path
        d="M36 50 C34 37, 50 32, 62 40 C72 48, 68 66, 52 68 C40 68, 34 60, 36 50 Z"
        fill={`url(#${petalMid})`}
      />
      <path
        d="M42 44 C48 36, 62 38, 64 50 C64 60, 52 66, 42 58 C38 52, 38 48, 42 44 Z"
        fill={`url(#${petalCore})`}
      />

      {/* Inner Spiral Core */}
      <path
        d="M46 50 C46 44, 56 44, 56 51 C56 56, 48 58, 46 53 C45 51, 47 48, 51 48"
        fill="none"
        stroke="#FFE0F0"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
