"use client";

interface TrackEntry {
  src: string;
  title?: string;
}

interface AudioManifest {
  beds?: Record<string, { src: string; duration?: number }>;
  sfx?: Record<string, { src: string; duration?: number }>;
  voices?: Record<string, { src: string; duration?: number; text?: string }>;
  playlists?: Record<string, TrackEntry[]>;
  cues?: Record<string, { fast?: boolean; fromStart?: boolean }>;
  musicLevel?: number;
}

interface PlaylistState {
  name: string;
  tracks: TrackEntry[];
  idx: number;
  el: HTMLAudioElement;
  gain: GainNode | null;
  lastIn: number;
  off: boolean;
  resume: number;
  target?: number;
  shelf?: ReturnType<typeof setTimeout>;
}

const SILENT_WAV =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";
const KEY = "hpad-sound-visit";
const BASE = "/assets/audio/";

const BED_MAP: Record<string, string[]> = {
  calm: ["hpad"],
  play: ["hpad"],
  hpad: ["hpad"],
  hpar: ["hpar", "hpad"],
  "dept-architecture": ["architecture", "hpad"],
  "dept-interior": ["interior", "hpad"],
  "dept-landscape": ["landscape", "hpad"],
  "dept-styling": ["styling", "hpad"],
  "dept-visions": ["visions", "hpad"],
};

const BANDS: [number, number][] = [
  [0, 3],
  [3, 9],
  [9, 26],
  [26, 64],
];

function resolveAudioUrl(src: string): string {
  if (src.startsWith("/")) return src;
  if (src.startsWith("assets/")) return `/${src}`;
  if (/\//.test(src)) return `/${src}`;
  return `${BASE}${src}`;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bedBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private meter: AnalyserNode | null = null;
  private man: AudioManifest | null = null;
  private manP: Promise<AudioManifest | null> | null = null;
  private buffers: Record<string, AudioBuffer | undefined> = {};
  private loading: Record<string, Promise<AudioBuffer | null> | undefined> = {};
  private lastSfx: Record<string, number> = {};
  private lists: Record<string, PlaylistState> = {};
  private nowPlaying: PlaylistState | null = null;
  private bedWanted = "calm";
  private firstIn = 0;
  private want = true;
  private readied = false;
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
    return this.want && !!this.ctx && this.ctx.state === "running";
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

  public loadManifest(): Promise<AudioManifest | null> {
    if (!this.manP) {
      this.manP = fetch(`${BASE}audio.json`, { cache: "no-cache" })
        .then((r) => (r.ok ? (r.json() as Promise<AudioManifest>) : null))
        .then((m) => {
          this.man = m;
          return m;
        })
        .catch(() => null);
    }
    return this.manP;
  }

  private loadBuffer(kind: "sfx" | "beds", name: string): Promise<AudioBuffer | null> {
    const key = `${kind}:${name}`;
    const cached = this.buffers[key];
    if (cached) return Promise.resolve(cached);
    const inFlight = this.loading[key];
    if (inFlight) return inFlight;
    this.loading[key] = this.loadManifest()
      .then((m) => {
        const entry = m?.[kind]?.[name];
        if (!entry?.src || !this.ctx) return null;
        return fetch(resolveAudioUrl(entry.src))
          .then((r) => r.arrayBuffer())
          .then((arr) => this.ctx!.decodeAudioData(arr))
          .then((buf) => {
            this.buffers[key] = buf;
            return buf;
          });
      })
      .catch(() => null);
    return this.loading[key];
  }

  private makePlaylist(name: string, cold = false): PlaylistState | null {
    if (this.lists[name]) return this.lists[name];
    const tr = this.man?.playlists?.[name];
    if (!tr || !tr.length) return null;

    const key = `hpad-music-${name}`;
    const skey = `hpad-music-sess-${name}`;
    let idx = NaN;
    try {
      const sess = parseInt(sessionStorage.getItem(skey) ?? "", 10);
      if (!Number.isNaN(sess) && sess >= 0 && sess < tr.length) {
        idx = sess;
      } else {
        const stored = parseInt(localStorage.getItem(key) ?? "", 10);
        idx = Number.isNaN(stored) || stored < 0 ? 0 : (stored + 1) % tr.length;
        localStorage.setItem(key, String(idx));
        sessionStorage.setItem(skey, String(idx));
      }
    } catch {
      idx = 0;
    }

    const el = new Audio();
    el.preload = "auto";
    const listState: PlaylistState = {
      name,
      tracks: tr,
      idx,
      el,
      gain: null,
      lastIn: -1e9,
      off: true,
      resume: 0,
    };

    el.addEventListener("ended", () => {
      if (listState.off) return;
      listState.idx = (listState.idx + 1) % tr.length;
      try {
        localStorage.setItem(key, String(listState.idx));
        sessionStorage.setItem(skey, String(listState.idx));
      } catch {
        // ignore storage restrictions
      }
      el.src = resolveAudioUrl(tr[listState.idx].src);
      if (this.nowPlaying === listState && this.want) {
        el.play().catch(() => {});
      }
    });

    this.lists[name] = listState;
    if (cold) {
      el.src = SILENT_WAV;
      el.play().catch(() => {});
    } else {
      this.unshelve(listState);
    }
    return listState;
  }

  private connectPlaylist(name: string, cold = false): PlaylistState | null {
    const listState = this.ctx ? this.makePlaylist(name, cold) : null;
    if (listState && !listState.gain && this.ctx && this.bedBus) {
      listState.gain = this.ctx.createGain();
      listState.gain.gain.value = 0;
      this.ctx.createMediaElementSource(listState.el).connect(listState.gain);
      listState.gain.connect(this.bedBus);
    }
    return listState;
  }

  private readyPlaylists(): void {
    if (this.readied || !this.man?.playlists || !this.ctx) return;
    this.readied = true;
    document.querySelectorAll<HTMLElement>("[data-bed]").forEach((section) => {
      const bed = section.getAttribute("data-bed") ?? "calm";
      const chain = BED_MAP[bed] ?? [];
      for (const item of chain) {
        if (this.connectPlaylist(item, true)) break;
      }
    });
  }

  private unshelve(L: PlaylistState): void {
    if (L.shelf) clearTimeout(L.shelf);
    if (!L.off) return;
    L.off = false;
    L.el.src = resolveAudioUrl(L.tracks[L.idx].src);
    if (L.resume > 1) {
      L.el.addEventListener(
        "loadedmetadata",
        () => {
          if (L.resume) {
            try {
              L.el.currentTime = Math.min(L.resume, (L.el.duration || 1e9) - 3);
            } catch {
              // ignore
            }
          }
        },
        { once: true }
      );
    }
  }

  private ramp(g: GainNode, to: number, seconds: number): void {
    if (!this.ctx) return;
    g.gain.cancelScheduledValues(this.ctx.currentTime);
    g.gain.setValueAtTime(g.gain.value, this.ctx.currentTime);
    g.gain.linearRampToValueAtTime(to, this.ctx.currentTime + seconds);
  }

  private setMusic(name: string, force = false): boolean {
    const chain = BED_MAP[name] ?? [name];
    let target: PlaylistState | null = null;
    for (const c of chain) {
      target = this.connectPlaylist(c);
      if (target) break;
    }
    if (!target) return false;
    if (this.nowPlaying === target && !force) {
      if (target.el.paused && this.want) target.el.play().catch(() => {});
      return true;
    }
    const old = this.nowPlaying;
    const cue = this.man?.cues?.[target.name] ?? {};
    const switching = old !== target;
    this.nowPlaying = target;

    if (old && switching && old.gain) {
      old.target = 0;
      this.ramp(old.gain, 0, cue.fast ? 0.35 : 1.6);
      setTimeout(() => {
        if (this.nowPlaying !== old) old.el.pause();
      }, cue.fast ? 450 : 1700);
    }

    this.unshelve(target);
    if (switching && cue.fromStart && performance.now() - target.lastIn > 25000) {
      target.resume = 0;
      try {
        target.el.currentTime = 0;
      } catch {
        // ignore
      }
    }
    if (switching) target.lastIn = performance.now();
    target.el.play().catch(() => {});
    const level = this.man?.musicLevel ?? 0.45;
    if (target.gain && (switching || target.target !== level)) {
      this.ramp(target.gain, level, this.firstIn || (cue.fast ? 0.12 : 1.8));
      target.target = level;
    }
    this.firstIn = 0;
    return true;
  }

  public unlock(): Promise<void> {
    if (!this.want) return Promise.resolve();
    const fresh = !this.ctx || this.ctx.state !== "running";
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return Promise.resolve();
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);

      this.bedBus = this.ctx.createGain();
      this.bedBus.gain.value = 1;
      this.bedBus.connect(this.master);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.8;
      this.sfxBus.connect(this.master);

      this.meter = this.ctx.createAnalyser();
      this.meter.fftSize = 256;
      this.meter.smoothingTimeConstant = 0.7;
      this.master.connect(this.meter);

      this.loadManifest().then((m) => {
        if (!m?.sfx) return;
        Object.keys(m.sfx).forEach((name) => this.loadBuffer("sfx", name));
      });
    }
    this.readyPlaylists();
    if (!fresh) return Promise.resolve();
    if (!this.nowPlaying) this.firstIn = this.firstIn || 0.3;
    this.setMusic(this.bedWanted, true);
    const resumeP =
      this.ctx.state === "suspended" ? this.ctx.resume() : Promise.resolve();
    return resumeP.then(() => {
      this.emit();
      this.setBed(this.bedWanted, true);
    });
  }

  public setBed(name: string, force = false): void {
    this.bedWanted = name;
    if (!this.ctx || !this.want || this.ctx.state !== "running") return;
    if (!this.man) {
      this.loadManifest().then((m) => {
        if (m) this.setBed(this.bedWanted, force);
      });
      return;
    }
    this.setMusic(name, force);
  }

  public play(name: string, opts?: { vol?: number; gap?: number; rate?: number }): void {
    if (!this.want || !this.ctx || this.ctx.state !== "running") return;
    const t = performance.now();
    if (this.lastSfx[name] && t - this.lastSfx[name] < (opts?.gap ?? 55)) return;
    this.lastSfx[name] = t;
    const buf = this.buffers[`sfx:${name}`];
    if (!buf) {
      this.loadBuffer("sfx", name);
      return;
    }
    if (!this.sfxBus) return;
    const src = this.ctx.createBufferSource();
    const g = this.ctx.createGain();
    src.buffer = buf;
    src.playbackRate.value = opts?.rate ?? 0.94 + Math.random() * 0.12;
    g.gain.value = opts?.vol ?? 0.6;
    src.connect(g);
    g.connect(this.sfxBus);
    src.start();
  }

  public setOn(on: boolean): void {
    this.want = on;
    try {
      sessionStorage.setItem(KEY, this.want ? "on" : "off");
    } catch {
      // ignore
    }
    if (this.want) {
      this.unlock().then(() => this.play("click", { vol: 0.5 }));
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().then(() => this.emit());
      }
    } else {
      Object.values(this.lists).forEach((l) => l.el.pause());
      if (this.ctx) {
        this.ctx.suspend().then(() => this.emit());
      }
    }
    this.emit();
  }

  public toggle(): void {
    if (this.want && !(this.ctx && this.ctx.state === "running")) {
      this.unlock().then(() => {
        this.play("click", { vol: 0.5 });
        this.emit();
      });
      this.emit();
      return;
    }
    this.setOn(!this.want);
  }
}

export const soundEngine = new SoundEngine();
