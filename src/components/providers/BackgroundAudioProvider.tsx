"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const TRACK_SRC = "/assets/audio/arulo-serene-view.mp3";
const BG_VOLUME = 0.18;

interface BackgroundAudioContextValue {
  /** True only when the <audio> element is genuinely playing and audible. */
  isPlaying: boolean;
  /** True only when the user explicitly clicked mute during this visit. */
  userMuted: boolean;
  /** Alias for actual audible playback state so UI indicators never lie. */
  soundOn: boolean;
  /** Accessible status label matching actual playback state. */
  soundLabel: string;
  /** Toggle playback cleanly; starts immediately if paused/blocked, fades out if playing. */
  toggleSound: () => void;
}

const BackgroundAudioContext =
  createContext<BackgroundAudioContextValue | null>(null);

export function useBackgroundAudio(): BackgroundAudioContextValue {
  const ctx = useContext(BackgroundAudioContext);
  if (!ctx) {
    throw new Error(
      "useBackgroundAudio must be used within BackgroundAudioProvider"
    );
  }
  return ctx;
}

function isAudioAudible(el: HTMLAudioElement | null): boolean {
  return (
    !!el && !el.paused && !el.ended && !el.muted && el.volume > 0.001
  );
}

export function BackgroundAudioProvider({
  children,
}: {
  children: ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const blockedRef = useRef(false);
  const inFlightRef = useRef(false);
  const fadeRafRef = useRef(0);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = 0;
    }
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const syncState = useCallback(() => {
    const active = isAudioAudible(audioRef.current);
    setIsPlaying(active);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("sound-on", active);
    }
  }, []);

  const attemptPlay = useCallback(
    (fromGesture: boolean) => {
      const el = audioRef.current;
      if (!el || userMutedRef.current) return;

      if (fromGesture) {
        blockedRef.current = false;
      }

      cancelFade();
      el.muted = false;
      el.volume = BG_VOLUME;

      if (!el.paused) {
        syncState();
        return;
      }

      if (inFlightRef.current && !fromGesture) return;

      inFlightRef.current = true;
      const promise = el.play();
      if (!promise) {
        inFlightRef.current = false;
        syncState();
        return;
      }

      promise
        .then(() => {
          inFlightRef.current = false;
          blockedRef.current = false;
          if (userMutedRef.current) {
            el.pause();
          } else {
            el.muted = false;
            el.volume = BG_VOLUME;
          }
          syncState();
        })
        .catch((err: unknown) => {
          inFlightRef.current = false;
          const name = (err as { name?: string } | null)?.name;
          if (name === "NotAllowedError") {
            blockedRef.current = true;
          }
          syncState();
        });
    },
    [cancelFade, syncState]
  );

  const fadeOutAndPause = useCallback(() => {
    const el = audioRef.current;
    if (!el || el.paused) {
      syncState();
      return;
    }
    cancelFade();
    const startVol = el.volume;
    const startTime = performance.now();
    const durationMs = 200;

    const step = (now: number) => {
      if (!userMutedRef.current) return;
      const t = Math.min(1, (now - startTime) / durationMs);
      el.volume = Math.max(0, startVol * (1 - t));
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = 0;
        el.pause();
        syncState();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
    pauseTimerRef.current = setTimeout(() => {
      pauseTimerRef.current = null;
      if (userMutedRef.current) {
        el.pause();
        syncState();
      }
    }, durationMs + 60);
  }, [cancelFade, syncState]);

  const toggleSound = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;

    if (!userMutedRef.current && isAudioAudible(el)) {
      userMutedRef.current = true;
      setUserMuted(true);
      fadeOutAndPause();
      return;
    }

    userMutedRef.current = false;
    setUserMuted(false);
    attemptPlay(true);
  }, [attemptPlay, fadeOutAndPause]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    el.loop = true;
    el.preload = "auto";
    el.muted = false;
    el.volume = BG_VOLUME;

    const onPlaying = () => {
      blockedRef.current = false;
      syncState();
    };
    const onPause = () => syncState();
    const onVolumeChange = () => syncState();
    const onError = () => {
      inFlightRef.current = false;
      syncState();
    };
    const onCanPlay = () => {
      if (!userMutedRef.current && el.paused && !blockedRef.current) {
        attemptPlay(false);
      }
    };
    const onEnded = () => {
      if (!userMutedRef.current) {
        el.currentTime = 0;
        attemptPlay(false);
      } else {
        syncState();
      }
    };

    el.addEventListener("playing", onPlaying);
    el.addEventListener("pause", onPause);
    el.addEventListener("volumechange", onVolumeChange);
    el.addEventListener("error", onError);
    el.addEventListener("canplay", onCanPlay);
    el.addEventListener("ended", onEnded);

    // Attempt immediate playback on mount (succeeds immediately where browser permits autoplay).
    attemptPlay(false);

    // Start synchronously on the very first user gesture anywhere outside the sound toggle button.
    const onFirstGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-sound-control]")) return;
      if (!userMutedRef.current && el.paused) {
        attemptPlay(true);
      }
    };

    const gestureEvents = [
      "pointerdown",
      "click",
      "touchstart",
      "touchend",
      "keydown",
    ] as const;
    gestureEvents.forEach((ev) =>
      window.addEventListener(ev, onFirstGesture, {
        capture: true,
        passive: true,
      })
    );

    const onResumeLifecycle = () => {
      if (!userMutedRef.current && !document.hidden && el.paused) {
        attemptPlay(false);
      }
    };
    document.addEventListener("visibilitychange", onResumeLifecycle);
    window.addEventListener("pageshow", onResumeLifecycle);
    window.addEventListener("focus", onResumeLifecycle);

    return () => {
      cancelFade();
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("volumechange", onVolumeChange);
      el.removeEventListener("error", onError);
      el.removeEventListener("canplay", onCanPlay);
      el.removeEventListener("ended", onEnded);
      gestureEvents.forEach((ev) =>
        window.removeEventListener(ev, onFirstGesture, { capture: true })
      );
      document.removeEventListener("visibilitychange", onResumeLifecycle);
      window.removeEventListener("pageshow", onResumeLifecycle);
      window.removeEventListener("focus", onResumeLifecycle);
    };
  }, [attemptPlay, cancelFade, syncState]);

  const soundLabel = isPlaying
    ? "Sound on"
    : userMuted
      ? "Sound off"
      : "Tap for sound";

  return (
    <BackgroundAudioContext.Provider
      value={{
        isPlaying,
        userMuted,
        soundOn: isPlaying,
        soundLabel,
        toggleSound,
      }}
    >
      <audio
        ref={audioRef}
        id="kbp-bg-audio"
        src={TRACK_SRC}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
        hidden
      />
      {children}
    </BackgroundAudioContext.Provider>
  );
}
