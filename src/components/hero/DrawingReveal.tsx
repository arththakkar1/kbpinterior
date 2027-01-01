"use client";

import { useEffect, useRef } from "react";
import { HERO_CONFIG } from "@/lib/site-data";
import { useCms } from "@/components/providers/CmsProvider";

const VERT_SHADER = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAG_SHADER = [
  "precision highp float;",
  "uniform sampler2D uPhoto,uColour,uLines;",
  "uniform vec2 uRes,uCenter,uHalf;",
  "uniform float uAngle,uRadius,uBorder,uShadow,uAppear,uLine,uFill,uLife,uZoom,uRot,uAspect,uTime,uDpr,uHasPhoto;",
  "uniform vec3 uPaper;uniform vec4 uWater;uniform vec2 uOrigin;",
  "uniform vec4 uRip[10];",
  "uniform vec4 uLens[12];uniform vec3 uHead;uniform float uLensR,uClouds;uniform vec2 uPan;",
  "float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
  "float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);",
  " return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}",
  "float box(vec2 q,vec2 h,float r){vec2 k=abs(q)-h+r;return length(max(k,0.))+min(max(k.x,k.y),0.)-r;}",
  "float flowers(vec2 t){return step(uWater.x,t.x)*step(t.x,uWater.y)*step(uWater.z,t.y)*step(t.y,uWater.w);}",
  "void main(){",
  " vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);",
  " vec2 d=px-uCenter;float c=cos(uAngle),s=sin(uAngle);",
  " vec2 q=vec2(c*d.x+s*d.y,-s*d.x+c*d.y);",
  " float sdf=box(q,uHalf,uRadius);",
  " float card=1.-smoothstep(-.8*uDpr,.8*uDpr,sdf);",
  " vec2 inner=max(uHalf-uBorder,vec2(1.));",
  " float pic=1.-smoothstep(-.8*uDpr,.8*uDpr,box(q,inner,max(uRadius-uBorder,0.)));",
  " vec2 cuv=q/(2.*inner)+.5;",
  " float ca=inner.x/inner.y;float ia=uRot>.5?1./uAspect:uAspect;",
  " vec2 sc=ca>ia?vec2(1.,ia/ca):vec2(ca/ia,1.);",
  " vec2 iuv=(1.-sc)*.5+cuv*sc;iuv=.5+(iuv-.5)/uZoom+uPan;",
  " vec2 t=uRot>.5?vec2(1.-iuv.y,iuv.x):iuv;",
  " vec2 off=vec2(0.);float hl=0.;",
  " for(int i=0;i<10;i++){vec4 r=uRip[i];float tt=uTime-r.z;if(r.w<=0.||tt<0.||tt>4.)continue;",
  "  vec2 w=(t-r.xy)*vec2(uAspect,1.);float dd=length(w);float fr=.075*tt;",
  "  float env=exp(-pow((dd-fr)*26.,2.))*exp(-1.1*tt)*smoothstep(0.,.05,tt);",
  "  float h=r.w*env*sin((dd-fr)*150.);vec2 dir=dd>1e-4?w/dd:vec2(0.);off+=dir*h*.0045/vec2(uAspect,1.);hl+=h;}",
  " float fm=flowers(t);",
  " vec2 tp=t+off*fm;",
  " vec3 photo=texture2D(uPhoto,tp).rgb+vec3(.10)*clamp(hl,-1.,1.)*fm;",
  " float cl=noise(t*vec2(2.6,1.8)+vec2(uTime*.021,uTime*.006))*.66+noise(t*vec2(6.,4.2)+vec2(uTime*.037,-uTime*.009))*.34;",
  " photo*=1.-uClouds*.12*smoothstep(.44,.8,cl);",
  " vec3 col=texture2D(uColour,t).rgb;",
  " float ln=texture2D(uLines,t).r;",
  " float n=noise(t*vec2(14.,8.))*.6+noise(t*vec2(41.,23.))*.4;",
  " float oL=t.x*.86+n*.22;float vL=smoothstep(oL,oL+.04,uLine*1.12);",
  " float oF=(t.x*.62+(1.-t.y)*.38)+n*.3;float vF=smoothstep(oF,oF+.07,uFill*1.32);",
  " vec3 paper=vec3(.984,.976,.953);",
  " vec3 sketch=mix(paper,col,vF);",
  " vec3 ink=vec3(.14,.12,.11);",
  " sketch=mix(sketch,ink,clamp(ln*.95,0.,1.)*vL);",
  " float oA=length((t-uOrigin)*vec2(1.,1.5))+n*.16;",
  " float life=uHasPhoto*smoothstep(-.035,.035,uLife*1.25-oA);",
  " float rim=exp(-pow((uLife*1.25-oA)*30.,2.))*(1.-step(.999,uLife))*uHasPhoto;",
  " float ln2=noise(px*.018/uDpr+uTime*.35)-.5;float lens=0.,edge=0.;",
  " if(uHead.z>.001){float dd=length(px-uHead.xy)+ln2*uLensR*.32;",
  "  lens=uHead.z*(1.-smoothstep(uLensR*.62,uLensR,dd));edge=uHead.z*exp(-pow((dd-uLensR)/(3.*uDpr),2.));}",
  " for(int i=0;i<12;i++){vec4 L=uLens[i];float age=uTime-L.z;if(L.w<=0.||age<0.||age>1.5)continue;",
  "  float r=uLensR*(.86-.4*age/1.5);float dd=length(px-L.xy)+ln2*r*.4;",
  "  lens=max(lens,L.w*(1.-smoothstep(0.,1.5,age))*(1.-smoothstep(r*.5,r,dd)));}",
  " life*=1.-lens;",
  " sketch=mix(sketch,col,lens);",
  " vec3 inside=mix(sketch,photo,life)+vec3(.35)*rim*(1.-life*.6);",
  " inside*=1.-.18*edge;",
  " vec3 cardCol=mix(vec3(.995,.994,.99),inside,pic);",
  " vec2 ds=d-vec2(0.,14.*uDpr)*uShadow;vec2 qs=vec2(c*ds.x+s*ds.y,-s*ds.x+c*ds.y);",
  " float sh=1.-smoothstep(-6.*uDpr,34.*uDpr,box(qs,uHalf,uRadius));",
  " vec3 bg=uPaper*(1.-.16*sh*uShadow);",
  " gl_FragColor=vec4(mix(bg,cardCol,card*uAppear),1.);",
  "}",
].join("\n");

interface DrawingRevealProps {
  heroRef: React.RefObject<HTMLElement | null>;
  mediaRef: React.RefObject<HTMLDivElement | null>;
  skipIntro?: boolean;
}

export function DrawingReveal({
  heroRef,
  mediaRef,
  skipIntro = false,
}: DrawingRevealProps) {
  const { cms } = useCms();
  const h = cms.home_hero;
  const photo = h.photo || HERO_CONFIG.photo;
  const photoLg = h.photoLg || photo;
  const photo4k = h.photo4k || photoLg;
  // Keep custom mobile artwork. The default photo uses responsive sources in both orientations.
  const portraitOverride = h.photoPortrait && h.photoPortrait !== HERO_CONFIG.photoPortrait;
  const pencilColour = h.pencilColour || HERO_CONFIG.pencilColour;
  const pencilLines = h.pencilLines || HERO_CONFIG.pencilLines;
  const pencilColourSm = h.pencilColourSm || pencilColour;
  const pencilLinesSm = h.pencilLinesSm || pencilLines;
  const svgDrawing = h.svgDrawing || HERO_CONFIG.svgDrawing;
  const alt = h.alt || HERO_CONFIG.alt;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const H = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const WATER = HERO_CONFIG.water;
    const ORIGIN = HERO_CONFIG.origin;
    const ASPECT = HERO_CONFIG.aspect;
    const KEY = "hpad-v5-intro2";
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      seen = false;
    }

    let gone = false;
    const setHeroState = (s: string) => {
      if (gone) s = "static";
      H.setAttribute("data-hero", s);
      window.dispatchEvent(new CustomEvent(`hero:${s}`));
    };

    let gl: WebGLRenderingContext | null = null;
    if (skipIntro) {
      setHeroState("static");
      return;
    }
    if (!reduce && fine && window.innerWidth >= 768) {
      try {
        gl =
          canvas.getContext("webgl", {
            antialias: false,
            alpha: false,
            premultipliedAlpha: false,
            powerPreference: "high-performance",
          }) ||
          (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
      } catch {
        gl = null;
      }
    }

    if (!gl) {
      setHeroState("static");
      return;
    }

    const ctx = gl;
    let disposed = false;
    let asleep = false;
    let live = false;
    const U: Record<string, WebGLUniformLocation | null> = {};
    let textures: WebGLTexture[] = [];

    const compile = (type: number, src: string) => {
      const sh = ctx.createShader(type);
      if (!sh) throw new Error("Shader alloc failed");
      ctx.shaderSource(sh, src);
      ctx.compileShader(sh);
      if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
        throw new Error(ctx.getShaderInfoLog(sh) || "Shader compile error");
      }
      return sh;
    };

    const makeTexture = (unit: number, fill: [number, number, number, number]) => {
      const t = ctx.createTexture();
      if (!t) throw new Error("Texture alloc failed");
      ctx.activeTexture(ctx.TEXTURE0 + unit);
      ctx.bindTexture(ctx.TEXTURE_2D, t);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
      ctx.texImage2D(
        ctx.TEXTURE_2D,
        0,
        ctx.RGBA,
        1,
        1,
        0,
        ctx.RGBA,
        ctx.UNSIGNED_BYTE,
        new Uint8Array(fill)
      );
      return t;
    };

    const buildProgram = () => {
      const prog = ctx.createProgram();
      if (!prog) throw new Error("Program alloc failed");
      ctx.attachShader(prog, compile(ctx.VERTEX_SHADER, VERT_SHADER));
      ctx.attachShader(prog, compile(ctx.FRAGMENT_SHADER, FRAG_SHADER));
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
        "uPhoto",
        "uColour",
        "uLines",
        "uRes",
        "uCenter",
        "uHalf",
        "uAngle",
        "uRadius",
        "uBorder",
        "uShadow",
        "uAppear",
        "uLine",
        "uFill",
        "uLife",
        "uZoom",
        "uRot",
        "uAspect",
        "uTime",
        "uDpr",
        "uHasPhoto",
        "uPaper",
        "uRip",
        "uWater",
        "uOrigin",
        "uLens",
        "uHead",
        "uLensR",
        "uClouds",
        "uPan",
      ].forEach((name) => {
        U[name] = ctx.getUniformLocation(prog, name);
      });

      ctx.uniform1i(U.uPhoto, 0);
      ctx.uniform1i(U.uColour, 1);
      ctx.uniform1i(U.uLines, 2);
      ctx.uniform3fv(U.uPaper, [0xf4 / 255, 0xf9 / 255, 0xfd / 255]);
      ctx.uniform1f(U.uAspect, ASPECT);
      ctx.uniform4fv(U.uWater, WATER);
      ctx.uniform2fv(U.uOrigin, ORIGIN);

      textures = [
        makeTexture(0, [244, 249, 253, 255]),
        makeTexture(1, [252, 251, 249, 255]),
        makeTexture(2, [0, 0, 0, 255]),
      ];
    };

    try {
      buildProgram();
    } catch {
      setHeroState("static");
      return;
    }

    const upload = (unit: number, img: HTMLImageElement) => {
      if (disposed || !textures[unit]) return;
      ctx.activeTexture(ctx.TEXTURE0 + unit);
      ctx.bindTexture(ctx.TEXTURE_2D, textures[unit]);
      try {
        ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGBA, ctx.RGBA, ctx.UNSIGNED_BYTE, img);
      } catch {
        gone = true;
        hero.classList.remove("is-gl");
        setHeroState("static");
      }
    };

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const im = new Image();
        try {
          const resolved = new URL(src, window.location.href);
          if (resolved.origin !== window.location.origin) {
            im.crossOrigin = "anonymous";
          }
        } catch {
          // ignore invalid URL
        }
        im.decoding = "async";
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = src;
      });

    const S = {
      appear: 0,
      line: 0,
      fill: 0,
      life: 0,
      open: 0,
      zoom: 1,
      hasPhoto: 0,
      clouds: 0,
      t0: performance.now(),
    };

    const lensPts = new Float32Array(48);
    let lensN = 0;
    const head = { x: 0, y: 0, s: 0, tx: 0, ty: 0, ts: 0 };
    const pan = [0, 0];
    let panT = [0, 0];
    let scrollZoom = 0;
    let lastPt: [number, number] | null = null;
    let lastPtT = 0;
    let lastMove = 0;
    let lastSweep = 0;
    let sweeps = 0;

    let W = 0;
    let Hh = 0;
    let dpr = 1;
    let cssW = 0;
    let cssH = 0;
    let portrait = false;

    const cardRect = (o: number) => {
      const ar = portrait ? 0.8 : ASPECT;
      const w0 = portrait
        ? Math.min(cssW * 0.66, 340, cssH * 0.48 * ar)
        : Math.min(cssW * 0.42, 660, cssH * 0.55 * ar);
      const h0 = w0 / ar;
      const w = w0 + (cssW - w0) * o;
      const h = h0 + (cssH - h0) * o;
      const cy0 = cssH * 0.47;
      const cy = cy0 + (cssH / 2 - cy0) * o;
      const ang = ((-7 * Math.PI) / 180) * (1 - o);
      const reach = Math.abs((h / 2) * Math.cos(ang)) + Math.abs((w / 2) * Math.sin(ang));
      return { cx: cssW / 2, cy, hw: w / 2, hh: h / 2, ang, reach };
    };

    const now = () => (performance.now() - S.t0) / 1000;
    let visible = true;
    let raf = 0;
    let busyUntil = 0;
    let tweening = 0;
    let speed = fine ? 1 : 2;
    let fc = 0;

    const wake = () => {
      busyUntil = Math.max(busyUntil, now() + 4.2);
      if (!raf && visible && !asleep && !disposed) {
        raf = requestAnimationFrame(frame);
      }
    };

    const lensR = () =>
      (fine
        ? Math.max(120, Math.min(190, cssW * 0.11))
        : Math.min(cssW, cssH) * 0.3) * dpr;

    const frame = () => {
      raf = 0;
      if (asleep || disposed) return;
      if (live && !fine && head.s < 0.01 && !tweening && (fc++ & 1)) {
        if (visible && !document.hidden) raf = requestAnimationFrame(frame);
        return;
      }

      const c = cardRect(S.open);
      const full = S.open >= 0.999 ? 2 : 0;
      ctx.uniform2f(U.uRes, W, Hh);
      ctx.uniform2f(U.uCenter, c.cx * dpr, c.cy * dpr);
      ctx.uniform2f(U.uHalf, (c.hw + full) * dpr, (c.hh + full) * dpr);
      ctx.uniform1f(U.uAngle, c.ang);
      ctx.uniform1f(U.uRadius, 3 * (1 - S.open) * dpr);
      ctx.uniform1f(U.uBorder, 10 * (1 - S.open) * dpr);
      ctx.uniform1f(U.uShadow, 1 - S.open);
      ctx.uniform1f(U.uAppear, S.appear);
      ctx.uniform1f(U.uLine, S.line);
      ctx.uniform1f(U.uFill, S.fill);
      ctx.uniform1f(U.uLife, S.life);
      ctx.uniform1f(U.uZoom, S.zoom);
      ctx.uniform1f(U.uRot, 0);
      ctx.uniform1f(U.uTime, now());
      ctx.uniform1f(U.uDpr, dpr);
      ctx.uniform1f(U.uHasPhoto, S.hasPhoto);
      ctx.uniform4fv(U.uRip, new Float32Array(40));

      if (live) {
        head.x += (head.tx - head.x) * 0.24;
        head.y += (head.ty - head.y) * 0.24;
        head.s += (head.ts - head.s) * 0.1;
        pan[0] += (panT[0] - pan[0]) * 0.045;
        pan[1] += (panT[1] - pan[1]) * 0.045;
        const breath =
          1 + S.clouds * (0.035 + 0.018 * (0.5 - 0.5 * Math.cos((now() * 2 * Math.PI) / 17)));
        S.zoom = (1 + 0.08 * scrollZoom) * breath;
        const m = (1 - 1 / S.zoom) / 2 - 0.001;
        pan[0] = Math.max(-m, Math.min(m, pan[0]));
        pan[1] = Math.max(-m, Math.min(m, pan[1]));
        ctx.uniform1f(U.uZoom, S.zoom);
      }

      ctx.uniform4fv(U.uLens, lensPts);
      ctx.uniform3f(U.uHead, head.x, head.y, head.s);
      ctx.uniform1f(U.uLensR, lensR());
      ctx.uniform1f(U.uClouds, S.clouds);
      ctx.uniform2f(U.uPan, pan[0], pan[1]);
      ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);

      if (visible && !document.hidden && (now() < busyUntil || tweening || live)) {
        raf = requestAnimationFrame(frame);
      }
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      cssW = Math.max(1, r.width);
      cssH = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, fine ? 1.6 : 1.5);
      W = Math.round(cssW * dpr);
      Hh = Math.round(cssH * dpr);
      if (canvas.width !== W || canvas.height !== Hh) {
        canvas.width = W;
        canvas.height = Hh;
      }
      ctx.viewport(0, 0, W, Hh);
      portrait = cssW / cssH < 0.95;
      const c0 = cardRect(0);
      hero.style.setProperty("--card-bottom", `${Math.round(c0.cy + c0.reach)}px`);
      hero.style.setProperty("--card-top", `${Math.round(c0.cy - c0.reach)}px`);
      wake();
    };

    const trail = (x: number, y: number) => {
      const t = performance.now();
      if (lastPt && (t - lastPtT < 45 || Math.hypot(x - lastPt[0], y - lastPt[1]) < 14 * dpr)) {
        return;
      }
      const i = (lensN++ % 12) * 4;
      lensPts[i] = x;
      lensPts[i + 1] = y;
      lensPts[i + 2] = now();
      lensPts[i + 3] = 1;
      lastPt = [x, y];
      lastPtT = t;
    };

    const aim = (x: number, y: number, on: boolean) => {
      head.tx = x;
      head.ty = y;
      head.ts = on ? 1 : 0;
      if (head.s < 0.05) {
        head.x = x;
        head.y = y;
      }
      if (on) trail(x, y);
    };

    const lensMove = (e: PointerEvent) => {
      if (!live) return;
      const b = canvas.getBoundingClientRect();
      lastMove = performance.now();
      aim((e.clientX - b.left) * dpr, (e.clientY - b.top) * dpr, true);
      panT[0] = -((e.clientX - b.left) / b.width - 0.5) * 0.016;
      panT[1] = -((e.clientY - b.top) / b.height - 0.5) * 0.012;
      wake();
    };

    let liftTimer = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        lensMove(e);
        return;
      }
      lensMove(e);
      clearTimeout(liftTimer);
      liftTimer = window.setTimeout(() => {
        head.ts = 0;
      }, 900);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      hero.classList.add("is-touched");
      lensMove(e);
      clearTimeout(liftTimer);
      liftTimer = window.setTimeout(() => {
        head.ts = 0;
      }, 1100);
    };

    const onPointerLeave = () => {
      head.ts = 0;
      panT = [0, 0];
    };

    const sweep = () => {
      if (!live || !visible || sweeps >= 3 || !fine || disposed) return;
      sweeps++;
      lastSweep = performance.now();
      const dir = sweeps % 2 ? 1 : -1;
      const y0 = Hh * (0.38 + Math.random() * 0.1);
      const x0 = W * (dir > 0 ? 0.12 : 0.88);
      const x1 = W * (dir > 0 ? 0.88 : 0.12);
      const a = performance.now();
      const dur = 2900;
      const step = () => {
        if (disposed || performance.now() - lastMove < 300) return;
        const k = Math.min(1, (performance.now() - a) / dur);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        aim(x0 + (x1 - x0) * e, y0 + Math.sin(k * Math.PI * 2) * Hh * 0.05, k > 0.04 && k < 0.94);
        wake();
        if (k < 1) requestAnimationFrame(step);
        else head.ts = 0;
      };
      step();
    };

    const sweepInterval = fine
      ? window.setInterval(() => {
          const t = performance.now();
          if (live && visible && !document.hidden && t - lastMove > 9000 && t - lastSweep > 13000) {
            sweep();
          }
        }, 1000)
      : 0;

    const easeVal = (name: string, k: number) => {
      if (name === "out") return 1 - Math.pow(1 - k, 3);
      if (name === "expo") {
        return k <= 0
          ? 0
          : k >= 1
            ? 1
            : k < 0.5
              ? Math.pow(2, 20 * k - 10) / 2
              : (2 - Math.pow(2, -20 * k + 10)) / 2;
      }
      return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    };

    const tween = (key: keyof typeof S, to: number, dur: number, name: string) => {
      tweening++;
      return new Promise<void>((resolve) => {
        const from = S[key] as number;
        let last = performance.now();
        let k = 0;
        wake();
        const step = () => {
          if (disposed) {
            tweening--;
            resolve();
            return;
          }
          const t = performance.now();
          k = Math.min(1, k + ((t - last) * speed) / (dur * 1000));
          last = t;
          (S[key] as number) = from + (to - from) * easeVal(name, k);
          if (k < 1) requestAnimationFrame(step);
          else {
            tweening--;
            resolve();
          }
        };
        step();
      });
    };

    const wait = (s: number) =>
      new Promise<void>((resolve) => setTimeout(resolve, (s * 1000) / speed));

    const hurry = () => {
      speed = 4;
      window.removeEventListener("wheel", hurry);
      window.removeEventListener("touchmove", hurry);
      window.removeEventListener("keydown", hurry);
    };

    const onZoom = (e: Event) => {
      scrollZoom = (e as CustomEvent<number>).detail || 0;
      if (!live) S.zoom = 1 + 0.08 * scrollZoom;
      wake();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      gone = true;
      hero.classList.remove("is-gl");
      setHeroState("static");
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerdown", onPointerDown, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("hero:zoom", onZoom);
    window.addEventListener("resize", size);
    window.addEventListener("wheel", hurry, { passive: true });
    window.addEventListener("touchmove", hurry, { passive: true });
    window.addEventListener("keydown", hurry);

    const io = new IntersectionObserver((entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible) wake();
    });
    io.observe(hero);

    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVisibility);

    size();

    const big = cssW * Math.min(window.devicePixelRatio || 1, 2) > 1700;
    const photoSrc = big ? photoLg : photo;
    const photoP = loadImg(photoSrc).then((im) => {
      upload(0, im);
      S.hasPhoto = 1;
      wake();
    });

    const colourSrc = cssW < 700 ? pencilColourSm : pencilColour;
    const linesSrc = cssW < 700 ? pencilLinesSm : pencilLines;

    Promise.all([loadImg(colourSrc), loadImg(linesSrc)])
      .then((ims) => {
        if (disposed || H.getAttribute("data-hero") === "static") return;
        upload(1, ims[0]);
        upload(2, ims[1]);
        hero.classList.add("is-gl");
        setHeroState("drawing");
        if (seen) {
          S.appear = 1;
          S.line = 1;
          S.fill = 1;
          return photoP
            .then(() => {
              S.life = 1;
              setHeroState("alive");
              return tween("open", 1, 0.9, "inout");
            });
        }
        return tween("appear", 1, 0.6, "out")
          .then(() =>
            Promise.all([
              tween("line", 1, 1.5, "inout"),
              wait(0.75).then(() => tween("fill", 1, 1.5, "inout")),
            ])
          )
          .then(() => photoP)
          .then(() => {
            setHeroState("alive");
            return tween("life", 1, 1.25, "inout");
          })
          .then(() => wait(0.4))
          .then(() => {
            setHeroState("opening");
            return tween("open", 1, 1.4, "expo");
          });
      })
      .then(() => {
        if (disposed || gone) return;
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {
          // ignore
        }
        setHeroState("ready");
        live = true;
        tween("clouds", 1, 2.6, "inout");
        setTimeout(sweep, 650);
      })
      .catch(() => {
        hero.classList.remove("is-gl");
        setHeroState("static");
      });

    return () => {
      disposed = true;
      asleep = true;
      if (raf) cancelAnimationFrame(raf);
      if (sweepInterval) clearInterval(sweepInterval);
      clearTimeout(liftTimer);
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerdown", onPointerDown);
      hero.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("hero:zoom", onZoom);
      window.removeEventListener("resize", size);
      window.removeEventListener("wheel", hurry);
      window.removeEventListener("touchmove", hurry);
      window.removeEventListener("keydown", hurry);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [heroRef, photo, photoLg, pencilColour, pencilLines, pencilColourSm, pencilLinesSm, skipIntro]);

  return (
    <div ref={mediaRef} className="hero-media">
      <picture className="hero-still">
        {portraitOverride && (
          <source media="(orientation: portrait)" srcSet={h.photoPortrait} />
        )}
        <img
          src={photo}
          srcSet={`${photo} 1600w, ${photoLg} 2400w, ${photo4k} 3840w`}
          sizes="(pointer: coarse) 100vw, (max-width: 767px) 100vw, max(100vw, 178svh, 925px)"
          width={1600}
          height={900}
          alt={alt}
          fetchPriority="high"
        />
      </picture>
      <img
        className="hero-svg-sketch"
        src={svgDrawing}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
      />
      <canvas ref={canvasRef} className="hero-gl" aria-hidden="true" />
    </div>
  );
}
