"use client";

const TRACK_SRC = "/assets/audio/arulo-serene-view.mp3";
const TARGET_VOLUME = 0.18;

class SoundEngine {
  private el: HTMLAudioElement | null = null;
  private want = true;
  private fadeRaf = 0;
  private pauseTimer: ReturnType<typeof setTimeout> | null = null;
  private lifecycleBound = false;
  private listeners = new Set<(on: boolean) => void>();

  public isWanted(): boolean {
    return this.want;
  }

  public isRunning(): boolean {
    return this.want && !!this.el && !this.el.paused;
  }

  public subscribe(cb: (on: boolean) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private emit(): void {
    if (typeof document === "undefined") return;
    const H = document.documentElement;
    H.classList.toggle("sound-on", this.want);
    H.classList.remove("sound-live");
    document
      .querySelectorAll<HTMLElement>(".hd-sound, [data-sound-toggle]")
      .forEach((b) => {
        b.setAttribute("aria-pressed", String(this.want));
        if (b.classList.contains("hd-sound")) {
          b.setAttribute("data-label", this.want ? "Sound on" : "Sound off");
        }
        const st = b.querySelector(".menu-sound-state");
        if (st) st.textContent = this.want ? "on" : "off";
      });
    this.listeners.forEach((cb) => cb(this.want));
  }

  private bindLifecycle(): void {
    if (this.lifecycleBound || typeof window === "undefined") return;
    this.lifecycleBound = true;

    const resumeIfWanted = () => {
      if (this.want && !document.hidden && (!this.el || this.el.paused)) {
        this.unlock();
      }
    };

    document.addEventListener("visibilitychange", resumeIfWanted);
    window.addEventListener("pageshow", resumeIfWanted);
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    this.bindLifecycle();
    if (!this.el) {
      const el = new Audio(TRACK_SRC);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      el.setAttribute("playsinline", "");
      this.el = el;
    }
    return this.el;
  }

  private cancelPendingFade(): void {
    if (this.fadeRaf) {
      cancelAnimationFrame(this.fadeRaf);
      this.fadeRaf = 0;
    }
    if (this.pauseTimer) {
      clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
  }

  private fadeTo(target: number, durationMs: number, onDone?: () => void): void {
    const el = this.el;
    if (!el) {
      onDone?.();
      return;
    }
    this.cancelPendingFade();
    const startVol = el.volume;
    const clampedTarget = Math.max(0, Math.min(1, target));
    if (Math.abs(clampedTarget - startVol) < 0.002 || durationMs <= 0) {
      el.volume = clampedTarget;
      onDone?.();
      return;
    }
    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      el.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * eased));
      if (t < 1) {
        this.fadeRaf = requestAnimationFrame(step);
      } else {
        this.fadeRaf = 0;
        onDone?.();
      }
    };
    this.fadeRaf = requestAnimationFrame(step);
  }

  public loadManifest(): Promise<null> {
    return Promise.resolve(null);
  }

  public unlock(): Promise<void> {
    if (!this.want || typeof window === "undefined") return Promise.resolve();
    const el = this.ensureAudio();
    if (!el) return Promise.resolve();

    this.cancelPendingFade();
    this.emit();

    // Call play() synchronously inside the current gesture so Safari/Brave/Chrome never drop activation.
    if (!el.paused) {
      if (el.volume < TARGET_VOLUME - 0.005) {
        this.fadeTo(TARGET_VOLUME, 600);
      }
      return Promise.resolve();
    }

    el.volume = Math.min(el.volume, TARGET_VOLUME);
    return el
      .play()
      .then(() => {
        if (!this.want) {
          el.pause();
          return;
        }
        this.fadeTo(TARGET_VOLUME, 900);
        this.emit();
      })
      .catch(() => {
        // Autoplay blocked before first gesture; keep want=true so the very next tap/click/key starts playback.
        this.emit();
      });
  }

  public setBed(_name: string, _force = false): void {
    if (!this.want) return;
    if (this.el?.paused) {
      this.unlock();
    }
  }

  public play(
    _name: string,
    _opts?: { vol?: number; gap?: number; rate?: number }
  ): void {
    // Only background music (Arulo - Serene View.mp3) is used; no sound effects.
  }

  public setOn(on: boolean): void {
    this.want = on;
    this.cancelPendingFade();
    if (this.want) {
      this.unlock();
    } else if (this.el && !this.el.paused) {
      this.fadeTo(0, 260, () => {
        if (!this.want) {
          this.el?.pause();
        }
      });
      this.pauseTimer = setTimeout(() => {
        this.pauseTimer = null;
        if (!this.want) {
          this.el?.pause();
        }
      }, 320);
    }
    this.emit();
  }

  public toggle(): void {
    if (this.want && !this.isRunning()) {
      this.unlock();
      this.emit();
      return;
    }
    this.setOn(!this.want);
  }
}

export const soundEngine = new SoundEngine();
