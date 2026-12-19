"use client";

const KEY = "kbp-sound-visit";
const TRACK_SRC = "/assets/audio/arulo-serene-view.mp3";
const TARGET_VOLUME = 0.18;

const BANDS: [number, number][] = [
  [0, 3],
  [3, 9],
  [9, 26],
  [26, 64],
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private meter: AnalyserNode | null = null;
  private el: HTMLAudioElement | null = null;
  private sourceConnected = false;
  private want = true;
  private meterRaf = 0;
  private meterN = 0;
  private bins: Uint8Array<ArrayBuffer> | null = null;
  private peaks = [0.05, 0.05, 0.05, 0.05];
  private listeners = new Set<(on: boolean) => void>();

  constructor() {
    if (typeof window !== "undefined") {
      try {
        this.want = sessionStorage.getItem(KEY) !== "off";
      } catch {
        this.want = true;
      }
    }
  }

  public isWanted(): boolean {
    return this.want;
  }

  public isRunning(): boolean {
    return this.want && !!this.el && !this.el.paused && (!this.ctx || this.ctx.state === "running");
  }

  public subscribe(cb: (on: boolean) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private emit(): void {
    const H = document.documentElement;
    H.classList.toggle("sound-on", this.want);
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
    if (this.isRunning() && this.meter && !this.meterRaf) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!still) {
        this.meterRaf = requestAnimationFrame(this.meterLoop);
      }
    }
  }

  private meterLoop = (): void => {
    this.meterRaf = 0;
    const bars = Array.from(
      document.querySelectorAll<HTMLElement>('.hd-sound[data-hydrated="true"] i')
    );
    const H = document.documentElement;
    if (
      !this.meter ||
      !this.want ||
      !this.ctx ||
      this.ctx.state !== "running" ||
      !this.el ||
      this.el.paused ||
      document.hidden
    ) {
      H.classList.remove("sound-live");
      bars.forEach((b) => {
        b.style.height = "";
      });
      return;
    }
    this.meterRaf = requestAnimationFrame(this.meterLoop);
    if ((this.meterN++ & 1) || H.classList.contains("hd-hide")) return;
    if (!this.bins) {
      this.bins = new Uint8Array(new ArrayBuffer(this.meter.frequencyBinCount));
    }
    this.meter.getByteFrequencyData(this.bins);
    bars.forEach((b, k) => {
      const range = BANDS[k];
      if (!range || !this.bins) return;
      let sum = 0;
      for (let j = range[0]; j < range[1]; j++) {
        sum += this.bins[j] ?? 0;
      }
      const v = sum / (range[1] - range[0]) / 255;
      this.peaks[k] = Math.max(this.peaks[k] * 0.996, v, 0.05);
      b.style.height = `${(12 + 88 * Math.min(1, v / this.peaks[k])).toFixed(0)}%`;
    });
    H.classList.add("sound-live");
  };

  private ensureAudio(): void {
    if (!this.el) {
      const el = new Audio(TRACK_SRC);
      el.loop = true;
      el.preload = "auto";
      this.el = el;
    }

    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      this.meter = this.ctx.createAnalyser();
      this.meter.fftSize = 256;
      this.meter.smoothingTimeConstant = 0.7;
      this.master.connect(this.meter);
    }

    if (this.ctx && this.master && this.el && !this.sourceConnected) {
      this.ctx.createMediaElementSource(this.el).connect(this.master);
      this.sourceConnected = true;
    }
  }

  private ramp(to: number, seconds: number): void {
    if (!this.ctx || !this.master) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setValueAtTime(this.master.gain.value, this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(to, this.ctx.currentTime + seconds);
  }

  public loadManifest(): Promise<null> {
    return Promise.resolve(null);
  }

  public unlock(): Promise<void> {
    if (!this.want || typeof window === "undefined") return Promise.resolve();
    this.ensureAudio();
    const resumeP =
      this.ctx && this.ctx.state === "suspended"
        ? this.ctx.resume()
        : Promise.resolve();

    return resumeP
      .then(() => {
        if (!this.want || !this.el) return;
        const wasPaused = this.el.paused;
        return this.el
          .play()
          .then(() => {
            if (wasPaused) this.ramp(TARGET_VOLUME, 1.2);
            this.emit();
          })
          .catch(() => {
            this.emit();
          });
      })
      .catch(() => {});
  }

  public setBed(_name: string, _force = false): void {
    if (!this.want) return;
    if (this.ctx && this.ctx.state === "running" && this.el?.paused) {
      this.el.play().catch(() => {});
      this.ramp(TARGET_VOLUME, 1.0);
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
    try {
      sessionStorage.setItem(KEY, this.want ? "on" : "off");
    } catch {
      // ignore
    }
    if (this.want) {
      this.unlock();
    } else {
      if (this.el) {
        this.ramp(0, 0.25);
        setTimeout(() => {
          if (!this.want) {
            this.el?.pause();
            if (this.ctx && this.ctx.state === "running") {
              this.ctx.suspend().then(() => this.emit());
            }
          }
        }, 280);
      } else if (this.ctx && this.ctx.state === "running") {
        this.ctx.suspend().then(() => this.emit());
      }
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
