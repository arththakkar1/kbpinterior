# KBP Interior — Architecture, Interior & Design

A Next.js App Router website styled after [https://hpad.co.in/](https://hpad.co.in/) and customized for **KBP Interior**, featuring the KBP Interior branding and logos (`public/images/logos/kbp-*.png`), PP Fragment typography (`PP Fragment Serif`, `Glare`, `Sans`, `Text`), WebGL drawing-to-photograph hero lens, pinned sideways department and realty chapters, WebGL curved project wall, scroll-driven construction before/after wipes, Web Audio sound engine, and three-mode enquiry sheet.

## Stack

- **Next.js 16** (App Router, Turbopack, React Compiler)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** + custom CSS variables
- **Motion for React (`motion/react`)** with `MotionConfig reducedMotion="user"`
- **GSAP + ScrollTrigger** for pinned horizontal runs and scroll-scrubbed wipes
- **Lenis** smooth scrolling (desktop fine-pointer only; disabled on mobile & reduced motion)
- **WebGL shaders** for the Hero drawing-to-photograph lens and Selected Work curved wall
- **Web Audio API** sound engine with section-aware ambient music and FFT equalizer bars

## Architecture

- `src/app/layout.tsx` & `src/app/globals.css`: Typography (`PP Fragment Serif`, `PP Fragment Glare`, `PP Fragment Sans`, `PP Fragment Text`), colour tokens, and layout primitives.
- `src/lib/site-data.ts`: All navigation, departments, featured projects, Realty worlds, construction comparisons, turnkey steps, and enquiry configuration.
- `src/lib/sound-engine.ts`: Web Audio ambient playlist and SFX engine unlocked on user gesture.
- `src/components/providers/HpadProvider.tsx`: Smooth scroll, theme/studio probe, scroll progress, header auto-tuck, and modal/drawer state.
- `src/components/navigation/`: `Header.tsx` (morphing mark, family dropdown, equalizer, Enquire, waving menu trigger) and `NavigationMenu.tsx`.
- `src/components/hero/`: `HeroSection.tsx`, `DrawingReveal.tsx` (WebGL shader + fallback picture), `HeroControls.tsx` (`Enter Oxygen` gate + intro + scroll cue).
- `src/components/sections/`: `FounderSection.tsx`, `DepartmentsSection.tsx`, `DepartmentDrawer.tsx`, `SelectedProjects.tsx`, `LearningSection.tsx`, `RealtySection.tsx`, `ConstructionTransition.tsx`, `ConstructionSection.tsx`, `TurnkeySection.tsx`, `FinalEnquirySection.tsx`.
- `src/components/enquiry/`: `EnquiryModal.tsx`, `DesignForm.tsx`, `VisitForm.tsx`, `TurnkeyForm.tsx`.
- `src/components/footer/Footer.tsx`: Watercolour artwork, HPA family marks, navigation, share, and back-to-top.
- `docs/reference-inspection.md`: Reference inspection notes captured from `https://hpad.co.in/`.

## Setup & Running

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For production:

```bash
npm run build
npm run start
```
