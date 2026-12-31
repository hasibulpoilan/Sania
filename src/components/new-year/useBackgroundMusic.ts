"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";

interface UseBackgroundMusicOptions {
  pausedByVideo?: boolean;
}

export function useBackgroundMusic(options?: UseBackgroundMusicOptions) {
  const pausedByVideo = Boolean(options?.pausedByVideo);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const unlockArmedRef = useRef(false);
  const pausedByVideoRef = useRef(pausedByVideo);
  const wasSuppressedRef = useRef(false);

  useEffect(() => {
    pausedByVideoRef.current = pausedByVideo;
  }, [pausedByVideo]);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolumeIn = useCallback(
    (audio: HTMLAudioElement) => {
      cancelFade();
      const startVol = NEW_YEAR_CONTENT.timings.musicFadeStartVolume;
      const targetVol = NEW_YEAR_CONTENT.timings.musicFadeTargetVolume;
      const duration = NEW_YEAR_CONTENT.timings.musicFadeInMs;

      audio.volume = startVol;
      const startedAt = performance.now();

      const step = (now: number) => {
        if (pausedByVideoRef.current) {
          fadeRafRef.current = null;
          return;
        }
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = progress * progress * (3 - 2 * progress);
        audio.volume = Math.min(
          1,
          Math.max(0, startVol + (targetVol - startVol) * eased)
        );
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const startPlayback = useCallback((): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio || pausedByVideoRef.current) return Promise.resolve(false);

    audio.volume = NEW_YEAR_CONTENT.timings.musicFadeStartVolume;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      return playPromise
        .then(() => {
          if (pausedByVideoRef.current) {
            audio.pause();
            setIsPlaying(false);
            return false;
          }
          setIsPlaying(true);
          fadeVolumeIn(audio);
          return true;
        })
        .catch(() => {
          setIsPlaying(false);
          return false;
        });
    }

    setIsPlaying(true);
    fadeVolumeIn(audio);
    return Promise.resolve(true);
  }, [fadeVolumeIn]);

  const toggleMusic = useCallback(() => {
    if (pausedByVideoRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      cancelFade();
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    void startPlayback();
  }, [cancelFade, isPlaying, startPlayback]);

  // Keep React playback state synchronized whenever the underlying <audio> element plays/pauses
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => {
      if (pausedByVideoRef.current) {
        audio.pause();
        setIsPlaying(false);
        return;
      }
      setIsPlaying(true);
    };

    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);
    return () => {
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  // Immediately silence system music on the final video section, and restore gently if navigating back
  useEffect(() => {
    const audio = audioRef.current;
    if (pausedByVideo) {
      wasSuppressedRef.current = true;
      unlockArmedRef.current = false;
      cancelFade();
      if (audio) {
        audio.pause();
      }
    } else if (wasSuppressedRef.current) {
      wasSuppressedRef.current = false;
      if (!userPausedRef.current) {
        void startPlayback();
      }
    }
  }, [pausedByVideo, cancelFade, startPlayback]);

  // Auto-start softly 2 seconds after page opens unless paused manually or currently in the video section
  useEffect(() => {
    if (!NEW_YEAR_CONTENT.assets.musicUrl.trim()) return;

    const handleFirstGesture = () => {
      if (!unlockArmedRef.current || userPausedRef.current || pausedByVideoRef.current) return;
      unlockArmedRef.current = false;
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      void startPlayback();
    };

    const timer = window.setTimeout(() => {
      if (userPausedRef.current || pausedByVideoRef.current) return;
      void startPlayback().then((started) => {
        if (!started && !userPausedRef.current && !pausedByVideoRef.current) {
          unlockArmedRef.current = true;
          window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
          window.addEventListener("keydown", handleFirstGesture, { passive: true });
        }
      });
    }, NEW_YEAR_CONTENT.timings.musicAutoStartDelayMs);

    const audio = audioRef.current;
    return () => {
      window.clearTimeout(timer);
      unlockArmedRef.current = false;
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      cancelFade();
      if (audio) {
        audio.pause();
      }
    };
  }, [cancelFade, startPlayback]);

  return {
    audioRef,
    isPlaying: isPlaying && !pausedByVideo,
    toggleMusic,
    musicUrl: NEW_YEAR_CONTENT.assets.musicUrl.trim(),
  };
}
