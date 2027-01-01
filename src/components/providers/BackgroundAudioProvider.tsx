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

import { usePathname } from "next/navigation";
import { useCms } from "@/components/providers/CmsProvider";

const DEFAULT_TRACK_SRC = "/assets/audio/arulo-serene-view.mp3";
const DEFAULT_BG_VOLUME = 0.18;

interface BackgroundAudioContextValue {
  /** True only when the <audio> element is genuinely playing and audible. */
  isPlaying: boolean;
  /** True only when the user explicitly clicked mute during this visit. */
  userMuted: boolean;
  /** Alias for actual audible playback state so UI indicators never lie. */
  soundOn: boolean;
  /** Accessible status label matching actual playback state. */
  soundLabel: string;
  /** Attempt playback immediately; resolves true on success and false on rejection. */
  play: () => Promise<boolean>;
  /** Toggle playback cleanly; pauses and sets userMuted=true if playing, otherwise unmutes and plays. */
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
  const pathname = usePathname();
  const isAudioBlockedRoute = Boolean(
    pathname?.startsWith("/admin") || pathname?.startsWith("/preview")
  );
  const { cms } = useCms();
  const trackSrc = cms.song?.src || DEFAULT_TRACK_SRC;
  const bgVolume =
    typeof cms.song?.volume === "number" ? cms.song.volume : DEFAULT_BG_VOLUME;
  const songEnabled = cms.song?.enabled !== false && !isAudioBlockedRoute;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const blockedRef = useRef(false);
  const requestedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const syncState = useCallback(() => {
    const active = isAudioAudible(audioRef.current);
    setIsPlaying(active);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("sound-on", active);
    }
  }, []);

  const play = useCallback(async (): Promise<boolean> => {
    const el = audioRef.current;
    if (!el || userMutedRef.current || !songEnabled) return false;

    requestedRef.current = true;
    el.muted = false;
    el.volume = bgVolume;

    if (!el.paused && !el.ended) {
      blockedRef.current = false;
      syncState();
      return true;
    }

    try {
      await el.play();
      if (userMutedRef.current) {
        el.pause();
        syncState();
        return false;
      }
      blockedRef.current = false;
      el.muted = false;
      el.volume = bgVolume;
      syncState();
      return true;
    } catch (err: unknown) {
      const name = (err as { name?: string } | null)?.name;
      if (name === "NotAllowedError") {
        blockedRef.current = true;
      }
      syncState();
      return false;
    }
  }, [syncState, bgVolume, songEnabled]);

  const toggleSound = useCallback(() => {
    const el = audioRef.current;
    if (!el || isAudioBlockedRoute) return;

    if (!userMutedRef.current && !el.paused && !el.ended) {
      userMutedRef.current = true;
      setUserMuted(true);
      el.pause();
      syncState();
      return;
    }

    userMutedRef.current = false;
    setUserMuted(false);
    void play();
  }, [play, syncState, isAudioBlockedRoute]);

  // Immediately stop and mute background music on /admin and /preview routes.
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (isAudioBlockedRoute) {
      if (!el.paused) el.pause();
      el.muted = true;
      syncState();
      return;
    }
    el.muted = false;
    syncState();
  }, [isAudioBlockedRoute, syncState]);

  // Sync UI state with real <audio> events and handle visibility/loop recovery.
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    el.loop = true;
    el.muted = isAudioBlockedRoute;
    el.volume = bgVolume;

    const onPlay = () => {
      blockedRef.current = false;
      syncState();
    };
    const onPause = () => syncState();
    const onVolumeChange = () => syncState();
    const onError = () => syncState();
    const onCanPlay = () => {
      if (!requestedRef.current) return;
      if (
        !userMutedRef.current &&
        !document.hidden &&
        el.paused &&
        !blockedRef.current
      ) {
        void play();
      }
    };
    const onEnded = () => {
      if (!userMutedRef.current && !document.hidden) {
        el.currentTime = 0;
        void play();
      } else {
        syncState();
      }
    };
    const onVisibilityChange = () => {
      if (!requestedRef.current) return;
      if (document.hidden) {
        if (!el.paused) {
          el.pause();
        }
        return;
      }
      if (!userMutedRef.current && el.paused) {
        void play();
      }
    };

    el.addEventListener("play", onPlay);
    el.addEventListener("playing", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("volumechange", onVolumeChange);
    el.addEventListener("error", onError);
    el.addEventListener("canplay", onCanPlay);
    el.addEventListener("ended", onEnded);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("playing", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("volumechange", onVolumeChange);
      el.removeEventListener("error", onError);
      el.removeEventListener("canplay", onCanPlay);
      el.removeEventListener("ended", onEnded);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [play, syncState, bgVolume]);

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
        play,
        toggleSound,
      }}
    >
      <audio
        ref={audioRef}
        id="kbp-bg-audio"
        src={trackSrc}
        loop
        preload="none"
        playsInline
        aria-hidden="true"
        hidden
      />
      {children}
    </BackgroundAudioContext.Provider>
  );
}
