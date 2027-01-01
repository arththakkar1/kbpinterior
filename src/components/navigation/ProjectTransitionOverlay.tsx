"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export interface ProjectExpandOrigin {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface ActiveProjectTransition {
  id: number;
  href: string;
  slug: string;
  title: string;
  code: string;
  subtitle?: string;
  coverImage: string;
  direction: "forward" | "back";
  useHistoryBack?: boolean;
  fromPathname?: string;
  phase: "entering" | "exiting";
  origin: ProjectExpandOrigin | null;
}

interface ProjectTransitionOverlayProps {
  transition: ActiveProjectTransition | null;
  onStartNavigate: (href: string, id: number) => void;
  onExpandReady: (id: number) => void;
  onFinishTransition: (id: number) => void;
}

export function ProjectTransitionOverlay(props: ProjectTransitionOverlayProps) {
  if (!props.transition) return null;
  return (
    <ProjectTransitionOverlayInner
      {...props}
      transition={props.transition}
    />
  );
}

function ProjectTransitionOverlayInner({
  transition,
  onStartNavigate,
  onExpandReady,
  onFinishTransition,
}: Omit<ProjectTransitionOverlayProps, "transition"> & {
  transition: ActiveProjectTransition;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const onStartNavigateRef = useRef(onStartNavigate);
  const onExpandReadyRef = useRef(onExpandReady);
  const onFinishRef = useRef(onFinishTransition);

  useEffect(() => {
    onStartNavigateRef.current = onStartNavigate;
  }, [onStartNavigate]);

  useEffect(() => {
    onExpandReadyRef.current = onExpandReady;
  }, [onExpandReady]);

  useEffect(() => {
    onFinishRef.current = onFinishTransition;
  }, [onFinishTransition]);

  useGSAP(
    () => {
      if (!transition) return;
      const root = rootRef.current;
      const panel = panelRef.current;
      const heroImg = imgRef.current;
      if (!root || !panel) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          hasMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
          isMobile: "(max-width: 767px), (pointer: coarse)",
        },
        (context) => {
          const skip =
            Boolean(context.conditions?.reduceMotion) ||
            Boolean(context.conditions?.isMobile);

          if (skip) {
            if (transition.phase === "entering") {
              onStartNavigateRef.current(transition.href, transition.id);
              onExpandReadyRef.current(transition.id);
            } else {
              onFinishRef.current(transition.id);
            }
            return;
          }

          if (transition.phase === "entering") {
            if (transition.direction === "forward") {
              const from = transition.origin ?? {
                top: window.innerHeight * 0.18,
                right: window.innerWidth * 0.14,
                bottom: window.innerHeight * 0.18,
                left: window.innerWidth * 0.14,
              };
              const clip = {
                t: from.top,
                r: from.right,
                b: from.bottom,
                l: from.left,
                rad: 12,
              };

              const setClip = () => {
                panel.style.setProperty("--t", `${clip.t.toFixed(1)}px`);
                panel.style.setProperty("--r", `${clip.r.toFixed(1)}px`);
                panel.style.setProperty("--b", `${clip.b.toFixed(1)}px`);
                panel.style.setProperty("--l", `${clip.l.toFixed(1)}px`);
                panel.style.setProperty("--rad", `${clip.rad.toFixed(1)}px`);
              };

              setClip();

              if (heroImg) {
                gsap.fromTo(
                  heroImg,
                  { scale: 1.08, filter: "blur(12px)" },
                  { scale: 1, filter: "blur(0px)", duration: 1.3, ease: "expo.out" }
                );
              }

              const navTrigger = gsap.delayedCall(0.55, () => {
                onStartNavigateRef.current(transition.href, transition.id);
              });

              const tw = gsap.to(clip, {
                t: 0,
                r: 0,
                b: 0,
                l: 0,
                rad: 0,
                duration: 1.05,
                ease: "expo.inOut",
                onUpdate: setClip,
                onComplete: () => {
                  onExpandReadyRef.current(transition.id);
                },
              });

              return () => {
                navTrigger.kill();
                tw.kill();
              };
            } else {
              // Back transition: hold crisp cover cleanly while /projects mounts beneath
              panel.style.setProperty("--t", "0px");
              panel.style.setProperty("--r", "0px");
              panel.style.setProperty("--b", "0px");
              panel.style.setProperty("--l", "0px");
              panel.style.setProperty("--rad", "0px");

              onStartNavigateRef.current(transition.href, transition.id);
              onExpandReadyRef.current(transition.id);
              return;
            }
          }

          // Exiting phase: smooth handoff (forward fades cleanly over matching 100svh hero; back shrinks clip-path back to origin like DepartmentDrawer)
          if (transition.direction === "forward") {
            const tw = gsap.to(panel, {
              autoAlpha: 0,
              duration: 0.28,
              ease: "power2.out",
              onComplete: () => onFinishRef.current(transition.id),
            });
            return () => tw.kill();
          }

          const to = transition.origin ?? {
            top: window.innerHeight * 0.2,
            right: window.innerWidth * 0.16,
            bottom: window.innerHeight * 0.2,
            left: window.innerWidth * 0.16,
          };
          const clip = { t: 0, r: 0, b: 0, l: 0, rad: 0 };
          const setClip = () => {
            panel.style.setProperty("--t", `${clip.t.toFixed(1)}px`);
            panel.style.setProperty("--r", `${clip.r.toFixed(1)}px`);
            panel.style.setProperty("--b", `${clip.b.toFixed(1)}px`);
            panel.style.setProperty("--l", `${clip.l.toFixed(1)}px`);
            panel.style.setProperty("--rad", `${clip.rad.toFixed(1)}px`);
          };

          const tl = gsap.timeline({
            onComplete: () => onFinishRef.current(transition.id),
          });
          tl.to(
            clip,
            {
              t: to.top,
              r: to.right,
              b: to.bottom,
              l: to.left,
              rad: 12,
              duration: 0.85,
              ease: "expo.inOut",
              onUpdate: setClip,
            },
            0
          ).to(
            panel,
            {
              autoAlpha: 0,
              duration: 0.35,
              ease: "power2.out",
            },
            0.55
          );

          return () => {
            tl.kill();
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    {
      scope: rootRef,
      dependencies: [transition.id, transition.phase],
    }
  );

  return (
    <div
      ref={rootRef}
      className="proj-expand"
      role="status"
      aria-live="polite"
      aria-label={`Opening ${transition.title}`}
    >
      <div ref={panelRef} className="proj-expand-panel">
        <div className="proj-expand-hero">
          <img
            ref={imgRef}
            src={transition.coverImage}
            alt=""
            className="proj-expand-img"
          />
          <div className="proj-expand-scrim" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
