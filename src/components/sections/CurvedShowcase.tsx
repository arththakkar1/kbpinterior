"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RollText } from "@/components/ui/RollText";
import {
  mobileAspectAttrs,
  type MobileAspectRatio,
} from "@/lib/mobile-aspect";

gsap.registerPlugin(ScrollTrigger);

export interface CurvedShowcaseItem {
  id: string;
  name: string;
  code: string;
  image: string;
  mobileImage?: string;
  mobileAspect?: MobileAspectRatio;
  alt: string;
  width: number;
  height: number;
  fx: number;
  href?: string;
}

export interface CurvedShowcaseProps {
  items: CurvedShowcaseItem[];
  label: string;
  sectionId?: string;
  chapter?: string;
  bed?: string;
  curvature?: "inward" | "outward";
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  onItemSelect?: (item: CurvedShowcaseItem, index: number) => void;
}

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = [
  "precision highp float;",
  "uniform sampler2D uAtlas;",
  "uniform vec2 uRes;",
  "uniform float uScroll,uN,uCols,uRows,uTanX,uPitch,uCard,uCellH,uCellY,uHover,uReady,uOutward;",
  "uniform vec3 uBg;",
  "void main(){",
  " vec2 q=gl_FragCoord.xy/uRes;",
  " float nx=q.x*2.-1., ny=(1.-q.y)*2.-1.;",
  " float phi=uOutward>.5?asin(clamp(nx*.88,-.98,.98)):atan(nx*uTanX);",
  " float s=phi/uPitch+uScroll;",
  " float cPhi=max(.35,cos(phi));",
  " float Y=uOutward>.5?ny*(uTanX*uRes.y/uRes.x)/cPhi:ny*(uTanX*uRes.y/uRes.x)*cPhi;",
  " float v=(Y-uCellY)/uCellH+.5;",
  " vec3 col=uBg;",
  " float i=floor(s);",
  " float u=(s-i-(1.-uCard)*.5)/uCard;",
  " if(uReady>.5&&i>=0.&&i<uN&&u>=0.&&u<=1.&&v>=0.&&v<=1.){",
  "  float cx=mod(i,uCols), cy=floor(i/uCols+.001);",
  "  col=texture2D(uAtlas,vec2((cx+u)/uCols,(cy+v)/uRows)).rgb;",
  "  if(abs(i-uHover)<.5) col=col*1.06+.015;",
  " }",
  " col*=mix(1.,.5,smoothstep(.5,1.08,abs(nx)));",
  " gl_FragColor=vec4(col,1.);",
  "}",
].join("\n");

export function CurvedShowcase({
  items,
  label,
  sectionId,
  chapter,
  bed = "play",
  curvature = "inward",
  ctaLabel,
  ctaHref,
  onCtaClick,
  onItemSelect,
}: CurvedShowcaseProps) {
  const outward = curvature === "outward";
  const router = useRouter();
  const routerRef = useRef(router);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [counter, setCounter] = useState("01");
  const [pillText, setPillText] = useState("");
  const [isFlat, setIsFlat] = useState(false);

  const stRef = useRef<ScrollTrigger | null>(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const onSelectRef = useRef(onItemSelect);
  onSelectRef.current = onItemSelect;

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  const totalLabel = String(items.length).padStart(2, "0");
  const itemsKey = items
    .map((item) => `${item.id}|${item.name}|${item.code}|${item.image}|${item.fx}`)
    .join(";;");

  useEffect(() => {
    const root = pinRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const currentItems = itemsRef.current;
    const N = currentItems.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const fallbackFlat = () => {
      setIsFlat(true);
      root.classList.remove("is-gl");
      root.classList.add("curve-flat");
    };

    if (reduce || isMobile || N < 2) {
      fallbackFlat();
      return;
    }

    setIsFlat(false);
    root.classList.remove("curve-flat");

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        antialias: false,
        alpha: false,
        premultipliedAlpha: false,
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      fallbackFlat();
      return;
    }

    const ctx = gl;
    const BG: [number, number, number] = [30 / 255, 30 / 255, 32 / 255];
    const COLS = 3;
    const ROWS = Math.ceil(N / COLS);
    const U: Record<string, WebGLUniformLocation | null> = {};
    let tex: WebGLTexture | null = null;

    const sh = (type: number, src: string) => {
      const x = ctx.createShader(type);
      if (!x) throw new Error("Shader alloc error");
      ctx.shaderSource(x, src);
      ctx.compileShader(x);
      if (!ctx.getShaderParameter(x, ctx.COMPILE_STATUS)) {
        throw new Error(ctx.getShaderInfoLog(x) || "Shader compile error");
      }
      return x;
    };

    const setup = () => {
      const prog = ctx.createProgram();
      if (!prog) throw new Error("Program alloc error");
      ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, VERT));
      ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FRAG));
      ctx.linkProgram(prog);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
        throw new Error(ctx.getProgramInfoLog(prog) || "Program link error");
      }
      ctx.useProgram(prog);
      const buf = ctx.createBuffer();
      ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
      ctx.bufferData(
        ctx.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        ctx.STATIC_DRAW
      );
      const aLoc = ctx.getAttribLocation(prog, "a");
      ctx.enableVertexAttribArray(aLoc);
      ctx.vertexAttribPointer(aLoc, 2, ctx.FLOAT, false, 0, 0);

      [
        "uAtlas",
        "uRes",
        "uScroll",
        "uN",
        "uCols",
        "uRows",
        "uTanX",
        "uPitch",
        "uCard",
        "uCellH",
        "uCellY",
        "uHover",
        "uReady",
        "uOutward",
        "uBg",
      ].forEach((n) => {
        U[n] = ctx.getUniformLocation(prog, n);
      });

      ctx.uniform1i(U.uAtlas, 0);
      ctx.uniform3fv(U.uBg, BG);
      ctx.uniform1f(U.uN, N);
      ctx.uniform1f(U.uCols, COLS);
      ctx.uniform1f(U.uRows, ROWS);
      ctx.uniform1f(U.uOutward, outward ? 1 : 0);

      tex = ctx.createTexture();
      ctx.activeTexture(ctx.TEXTURE0);
      ctx.bindTexture(ctx.TEXTURE_2D, tex);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
      ctx.texImage2D(
        ctx.TEXTURE_2D,
        0,
        ctx.RGB,
        1,
        1,
        0,
        ctx.RGB,
        ctx.UNSIGNED_BYTE,
        new Uint8Array([30, 30, 32])
      );
    };

    try {
      setup();
    } catch {
      fallbackFlat();
      return;
    }

    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const CW = small ? 560 : 760;
    const IH = Math.round(CW / 0.86);
    const LH = Math.round(CW * 0.04);
    const PAD = Math.round(CW * 0.018);
    const CH = IH + LH;
    const IMG_AR = (CW - 2 * PAD) / (IH - 2 * PAD);
    const state = { ready: 0, scroll: 0.5, hover: -1 };
    let lastCount = "01";
    let disposed = false;

    const geo = { tanX: 1.19, pitch: 0.88, card: 0.92, cellH: 1, cellY: 0.06 };

    const draw = () => {
      if (disposed) return;
      ctx.uniform2f(U.uRes, canvas.width, canvas.height);
      ctx.uniform1f(U.uScroll, state.scroll);
      ctx.uniform1f(U.uTanX, geo.tanX);
      ctx.uniform1f(U.uPitch, geo.pitch);
      ctx.uniform1f(U.uCard, geo.card);
      ctx.uniform1f(U.uCellH, geo.cellH);
      ctx.uniform1f(U.uCellY, geo.cellY);
      ctx.uniform1f(U.uHover, state.hover);
      ctx.uniform1f(U.uReady, state.ready);
      ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);

      const k = Math.max(1, Math.min(N, Math.round(state.scroll + 0.5)));
      const t = (k < 10 ? "0" : "") + k;
      if (lastCount !== t) {
        lastCount = t;
        setCounter(t);
      }
    };

    const layout = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(2, Math.round(r.width * dpr));
      const ch = Math.max(2, Math.round(r.height * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.viewport(0, 0, canvas.width, canvas.height);
      const aspect = r.width / Math.max(1, r.height);
      const portrait = aspect < 1;
      geo.tanX = portrait ? 0.82 : 1.19;
      const half = outward
        ? Math.asin(Math.min(0.95, (portrait ? 0.84 : 0.36) * 0.88))
        : Math.atan((portrait ? 0.84 : 0.35) * geo.tanX);
      const cardW = 2 * half;
      const imgH = cardW / IMG_AR;
      geo.card = 0.9;
      geo.pitch = (cardW / geo.card) * (CW / (CW - 2 * PAD));
      geo.cellH = imgH * (CH / (IH - 2 * PAD));
      geo.cellY = geo.cellH * ((CH - IH) / CH) * 0.5;
      draw();
    };

    const roundedRect = (
      x: CanvasRenderingContext2D,
      c: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      x.beginPath();
      x.moveTo(c + r, y);
      x.arcTo(c + w, y, c + w, y + h, r);
      x.arcTo(c + w, y + h, c, y + h, r);
      x.arcTo(c, y + h, c, y, r);
      x.arcTo(c, y, c + w, y, r);
      x.closePath();
    };

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement | null>((resolve) => {
        if (!src) {
          resolve(null);
          return;
        }
        const im = new Image();
        im.decoding = "async";
        try {
          const resolved = new URL(src, window.location.href);
          if (resolved.origin !== window.location.origin) {
            im.crossOrigin = "anonymous";
          }
        } catch {
          // leave default for malformed/relative URLs
        }
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = src;
      });

    let built = false;
    const buildAtlas = () => {
      if (built) return;
      built = true;
      const fontsP = document.fonts?.load
        ? document.fonts.load('400 24px "PP Fragment Sans"').catch(() => {})
        : Promise.resolve();
      Promise.all([fontsP, ...currentItems.map((p) => loadImg(p.image))]).then((res) => {
        if (disposed) return;
        const ims = res.slice(1) as (HTMLImageElement | null)[];
        const c = document.createElement("canvas");
        c.width = COLS * CW;
        c.height = ROWS * CH;
        const x = c.getContext("2d");
        if (!x || !tex) return;
        x.imageSmoothingEnabled = true;
        x.imageSmoothingQuality = "high";
        x.fillStyle = "rgb(30,30,32)";
        x.fillRect(0, 0, c.width, c.height);
        ims.forEach((im, i) => {
          const entry = currentItems[i];
          const ox = (i % COLS) * CW;
          const oy = Math.floor(i / COLS) * CH;
          const w = CW - 2 * PAD;
          const h = IH - 2 * PAD;
          x.save();
          roundedRect(x, ox + PAD, oy + PAD, w, h, Math.round(CW * 0.028));
          x.clip();
          if (im) {
            const s = Math.max(w / im.naturalWidth, h / im.naturalHeight);
            const sw = w / s;
            const shh = h / s;
            const sx = Math.max(
              0,
              Math.min(im.naturalWidth - sw, im.naturalWidth * entry.fx - sw / 2)
            );
            const sy = (im.naturalHeight - shh) / 2;
            x.drawImage(im, sx, sy, sw, shh, ox + PAD, oy + PAD, w, h);
          }

          // Semi-transparent dark scrim over image for legible centered title
          const scrim = x.createLinearGradient(0, oy + PAD, 0, oy + PAD + h);
          scrim.addColorStop(0, "rgba(16, 15, 14, 0.24)");
          scrim.addColorStop(0.5, "rgba(16, 15, 14, 0.54)");
          scrim.addColorStop(1, "rgba(16, 15, 14, 0.34)");
          x.fillStyle = scrim;
          x.fillRect(ox + PAD, oy + PAD, w, h);

          const cxMid = ox + CW / 2;
          const cyMid = oy + PAD + h / 2;
          x.textAlign = "center";
          x.textBaseline = "middle";
          x.shadowColor = "rgba(0, 0, 0, 0.55)";
          x.shadowBlur = Math.round(CW * 0.02);

          const titleText = entry.name.toUpperCase();
          const titleSize = Math.round(CW * 0.056);
          x.font = `400 ${titleSize}px "PP Fragment Sans", sans-serif`;
          const maxTextW = w - Math.round(CW * 0.08);
          const codeOffset = Math.round(CW * 0.082);

          if (x.measureText(titleText).width <= maxTextW) {
            if (entry.code) {
              x.fillStyle = "rgba(245, 242, 236, 0.72)";
              x.font = `500 ${Math.round(CW * 0.024)}px "PP Fragment Sans", sans-serif`;
              x.fillText(entry.code, cxMid, cyMid - codeOffset, maxTextW);
            }

            x.fillStyle = "rgba(245, 242, 236, 0.96)";
            x.font = `400 ${titleSize}px "PP Fragment Sans", sans-serif`;
            x.fillText(
              titleText,
              cxMid,
              entry.code ? cyMid + Math.round(CW * 0.012) : cyMid,
              maxTextW
            );
          } else {
            const words = titleText.split(/\s+/);
            let splitIdx = Math.ceil(words.length / 2);
            let bestDiff = Infinity;
            for (let wi = 1; wi < words.length; wi++) {
              const w1 = x.measureText(words.slice(0, wi).join(" ")).width;
              const w2 = x.measureText(words.slice(wi).join(" ")).width;
              const diff = Math.abs(w1 - w2);
              if (diff < bestDiff) {
                bestDiff = diff;
                splitIdx = wi;
              }
            }
            const line1 = words.slice(0, splitIdx).join(" ");
            const line2 = words.slice(splitIdx).join(" ");

            if (entry.code) {
              x.fillStyle = "rgba(245, 242, 236, 0.72)";
              x.font = `500 ${Math.round(CW * 0.024)}px "PP Fragment Sans", sans-serif`;
              x.fillText(entry.code, cxMid, cyMid - Math.round(CW * 0.105), maxTextW);
            }

            x.fillStyle = "rgba(245, 242, 236, 0.96)";
            x.font = `400 ${titleSize}px "PP Fragment Sans", sans-serif`;
            x.fillText(
              line1,
              cxMid,
              entry.code ? cyMid - Math.round(CW * 0.018) : cyMid - Math.round(CW * 0.036),
              maxTextW
            );
            x.fillText(
              line2,
              cxMid,
              entry.code ? cyMid + Math.round(CW * 0.052) : cyMid + Math.round(CW * 0.034),
              maxTextW
            );
          }
          x.restore();
        });
        try {
          ctx.activeTexture(ctx.TEXTURE0);
          ctx.bindTexture(ctx.TEXTURE_2D, tex);
          ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGB, ctx.RGB, ctx.UNSIGNED_BYTE, c);
        } catch {
          c.width = 0;
          c.height = 0;
          fallbackFlat();
          return;
        }
        c.width = 0;
        c.height = 0;
        state.ready = 1;
        root.classList.add("is-gl");
        draw();
      });
    };

    const pick = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((cx - r.left) / r.width) * 2 - 1;
      const ny = ((cy - r.top) / r.height) * 2 - 1;
      const phi = outward
        ? Math.asin(Math.max(-0.98, Math.min(0.98, nx * 0.88)))
        : Math.atan(nx * geo.tanX);
      const s = phi / geo.pitch + state.scroll;
      const cPhi = Math.max(0.35, Math.cos(phi));
      const Y = outward
        ? ny * ((geo.tanX * r.height) / r.width) / cPhi
        : ny * ((geo.tanX * r.height) / r.width) * cPhi;
      const v = (Y - geo.cellY) / geo.cellH + 0.5;
      const i = Math.floor(s);
      const u = (s - i - (1 - geo.card) / 2) / geo.card;
      return i >= 0 && i < N && u >= 0 && u <= 1 && v >= 0 && v <= 1 - (CH - IH) / CH
        ? i
        : -1;
    };

    const onMove = (e: PointerEvent) => {
      const i = pick(e.clientX, e.clientY);
      if (i !== state.hover) {
        state.hover = i;
        canvas.style.cursor = i >= 0 ? "pointer" : "";
        draw();
      }
    };
    const onLeave = () => {
      if (state.hover !== -1) {
        state.hover = -1;
        draw();
      }
    };
    const onClick = (e: MouseEvent) => {
      const i = pick(e.clientX, e.clientY);
      if (i < 0) return;
      const item = currentItems[i];
      if (onSelectRef.current) {
        onSelectRef.current(item, i);
      } else if (item.href) {
        if (item.href.startsWith("/")) routerRef.current.push(item.href);
        else window.open(item.href, "_blank", "noopener");
      }
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          buildAtlas();
          io.disconnect();
        }
      },
      { rootMargin: "200% 0px 200% 0px" }
    );
    io.observe(root);

    layout();
    window.addEventListener("resize", layout);

    const o = { s: 0.5 };
    const tw = gsap.to(o, {
      s: N - 0.5,
      ease: "none",
      onUpdate: () => {
        state.scroll = o.s;
        draw();
      },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 0.62 * (N - 1))}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onToggle: (self) => root.classList.toggle("is-live", self.isActive),
      },
    });
    stRef.current = tw.scrollTrigger ?? null;
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => {
      disposed = true;
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
      window.removeEventListener("resize", layout);
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [outward, itemsKey]);

  return (
    <section
      className="curve"
      id={sectionId}
      data-theme="purple"
      data-studio="design"
      data-chapter={chapter}
      data-bed={bed}
    >
      <div
        ref={pinRef}
        className={`curve-pin ${pillText ? "is-focus" : ""} ${isFlat ? "curve-flat" : ""}`}
        data-curve=""
      >
        <p className="label curve-label">{label}</p>
        <canvas ref={canvasRef} className="curve-gl" aria-hidden="true" />
        <ol className="curve-list" data-curve-list="">
          {items.map((item, i) => {
            const href = item.href || "#enquire";
            const isExternal = href.startsWith("http");
            return (
              <li key={`${item.id}-${i}`}>
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  onClick={
                    onItemSelect
                      ? (e) => {
                          e.preventDefault();
                          onItemSelect(item, i);
                        }
                      : href.startsWith("/")
                        ? (e) => {
                            e.preventDefault();
                            router.push(href);
                          }
                        : undefined
                  }
                onFocus={() => {
                  setPillText(item.code ? `${item.name}  ${item.code}` : item.name);
                  const st = stRef.current;
                  if (!st) return;
                  const y = Math.round(
                    st.start +
                      ((st.end - st.start) * i) / Math.max(1, items.length - 1)
                  );
                  const lenis = (window as unknown as {
                    __lenis?: { scrollTo: (y: number, o: object) => void };
                  }).__lenis;
                  if (lenis) lenis.scrollTo(y, { duration: 0.9 });
                  else window.scrollTo({ top: y, behavior: "smooth" });
                }}
                onBlur={() => setPillText("")}
              >
                {item.image ? (
                  <picture>
                    {item.mobileImage ? (
                      <source
                        media="(max-width: 767px) and (orientation: portrait)"
                        srcSet={item.mobileImage}
                      />
                    ) : null}
                    <img
                      src={item.image}
                      sizes="(min-width: 900px) 30vw, 72vw"
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      decoding="async"
                      loading="lazy"
                      {...mobileAspectAttrs(item.mobileAspect)}
                    />
                  </picture>
                ) : null}
                <span className="curve-name">{item.name}</span>
                {item.code ? <span className="curve-code">{item.code}</span> : null}
                </a>
              </li>
            );
          })}
        </ol>
        <p className="curve-count label">
          <span>{counter}</span> / {totalLabel}
        </p>
        <p className="label curve-pill" aria-hidden="true">
          {pillText}
        </p>
      </div>

      {ctaLabel && (
        <div className="curve-foot">
          {ctaHref ? (
            (() => {
              const isExternal = ctaHref.startsWith("http");
              return (
                <a
                  className="btn btn-line"
                  href={ctaHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  onClick={
                    ctaHref.startsWith("/")
                      ? (e) => {
                          e.preventDefault();
                          router.push(ctaHref);
                        }
                      : undefined
                  }
                  aria-label={ctaLabel}
                >
                  <RollText text={ctaLabel} />
                </a>
              );
            })()
          ) : (
            <button
              type="button"
              className="btn btn-line"
              onClick={onCtaClick}
              aria-label={ctaLabel}
            >
              <RollText text={ctaLabel} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
