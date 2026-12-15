# HPAD (`https://hpad.co.in/`) Reference Inspection Document

Captured from live Google Chrome inspection of `https://hpad.co.in/` (`1440×900` viewport, `2x` DPR, full DOM, CSS, JS, and 44 scroll/interaction screenshots).

---

## 1. Visual System & Design Tokens

### Colour Palette
- `--ice`: `#F4F9FD` (primary paper/canvas background & light ink on dark surfaces)
- `--purple`: `#493D51` (primary brand ink & dark background for Founder / Selected Work / Menu / Enquiry sheet)
- `--maroon`: `#563D40` (hover fill, Learning display title, progress bar on light surfaces)
- `--grey`: `#787570` (muted secondary labels, footer base copyright)
- `--olive`: `#4E4A26` (Landscape department accent)
- `--aubergine`: `#2A2230` (HPA Realty dark transition panel & Interlude background)
- `--plum`: `#563D40` / `--deep-plum`: `#45292B` / `--mauve`: `#7A7180` / `--cream`: `#F3EEE7` (HPA Construction palette)
- **Monkey Forest**: `--forest: #568043`, `--canopy: #AAC779`, `--mf-cream: #F1EEDB`
- **A Note of Zen**: `--zen-ink: #1F0D14`, `--zen-olive: #90956F`, `--zen-mist: #F0EFEF`
- **Museum of Dreams**: `--mod-maroon: #430F01`, `--mod-olive: #736A50`, `--mod-paper: #FDFBF7`
- **Department paper surfaces**:
  - Architecture: `#F4F9FD`
  - Interior: `#F7F1EE`
  - Landscape: `#EFF3E6`
  - Styling: `#F4EFF6`
  - Visions: `#0E0D10` (night theme, B&W photo that transitions to colour on hover)

### Typography
- `--mono`: `"Oxygen Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` — used for all uppercase labels (`.label`: `0.7rem` desktop / `0.6875rem` mobile, `letter-spacing: 0.18em`), display headings (`.h2`, `.h3`, `.learn-title`, `.dch-name`, `.band-num`, `.fq-text`), buttons (`.btn`), and counters.
- `--sans`: `"Kumbh Sans", system-ui, -apple-system, "Segoe UI", sans-serif` — body copy (`16px`, `line-height: 1.5`), department lines, HPAC display heading (`clamp(2.5rem, 1rem + 5vw, 6.4rem)`).
- **Realty Card Fonts**:
  - Monkey Forest: `"Poppins"` (400 / 600)
  - A Note of Zen: `"Switzer"` (300 / 400)
  - Museum of Dreams: `"Work Sans"` (300 / 400)

### Layout & Spacing
- Gutter `--gut`: `max(clamp(20px, 4.4vw, 72px), env(safe-area-inset-left), env(safe-area-inset-right))`
- Header height `--hd-h`: `76px` (`64px` on `<= 699px`)
- Max wrapper width `.wrap`: `1720px`
- Scroll progress bar (`body::after`): `2px` fixed top bar scaled via `--prog` (`0` to `1`), switching between `--maroon` (light themes) and `--ice` (dark themes).

---

## 2. Exact Section Sequence & Behaviour

1. **Header & Navigation (`.hd` + `.menu`)**
   - Fixed top bar (`z-index: 60`), auto-tucks (`translateY(-115%)`) when scrolling down past `140px`, reappears on scroll up or focus-within.
   - Left: Morphing wordmark (`hpa` fixed left 70%, right 30% transitions vertically between `d` Design, `r` Realty, `c` Construction based on active section). Hovering/focusing opens glassmorphic dropdown (`.hd-drop`) with `Realty` (`hpar`) and `Construction` (`hpac`) links that preview-morph the header mark (`data-peek`).
   - Right: Sound equalizer toggle (4 dancing bars responding to live Web Audio analyser frequencies, `Sound on` / `Sound off` hover tooltip), `Enquire` rolling-letter link (`#enquire`, opens Design sheet), and 2-line `Menu` trigger that waves periodically/sympathetically and morphs into an `×` when open.
   - Fullscreen Menu overlay (`#menu`): `clip-path: circle(0 at calc(100% - 44px) 38px)` → `circle(150vmax ...)`, `#493D51` background, 10 uppercase links (`Home`, `Projects`, `Departments`, `Hiren Patel`, `Realty`, `Construction`, `Visions`, `Learning`, `Oxygen`, `Enquire`) with cursor-reactive letter hop, plus footer (`sales@hpad.co.in` and `Sound on/off` toggle).

2. **Cinematic Hero (`#top`, `.hero`)**
   - Full-viewport (`100svh`), **WebGL shader canvas** (`hero-gl`) with fallback `<picture>` (`hero-1600.webp` / `hero-2400.webp` / `hero-portrait-1080.webp`).
   - **Load Sequence**:
     - Tilted rounded card (`-7deg`, white border + drop shadow) appears on `--ice` paper (`state: drawing`).
     - Pencil outline (`hero-hockney-lines.webp`) sweeps in (`1.5s`), followed by colour fill (`hero-hockney-colour.webp`, `1.5s` delayed `0.75s`), reading `FIRST, A DRAWING.`
     - Photograph (`hero-1600.webp`) blooms radially from origin `(0.5, 0.42)` (`1.25s`, `state: alive`), revealing `THEN, A PLACE TO LIVE.`
     - Card straightens and expands (`1.4s` expo) to fill `100svh` (`state: opening` → `ready`).
   - **Gated Entrance (`Enter Oxygen`)**:
     - Page locks scroll (`html.gated`) showing the `Enter Oxygen` pill with 4 animated equalizer bars + 2 pulsing concentric rings + `Sound on` note.
     - Clicking `Enter Oxygen` unlocks scroll, starts ambient Web Audio music, dismisses the gate, and reveals:
       - Bottom-left dark-glass pill: *"An architecture and design studio in Ahmedabad, since 1989. Every project begins as a drawing."* + `View projects` CTA (`border-radius: 8px`) + `Oxygen, our studio, Ahmedabad` label.
       - Bottom-right: `Scroll` + `46px` dripping vertical hairline (`@keyframes drip`).
   - **Interactive Photograph-to-Drawing Lens**:
     - Moving cursor or dragging finger over the live hero activates a hand-torn noise-edged circular lens (`uHead` + 12 fading trail points `uLens[12]`) that turns the photograph back into the graphite/colour drawing underneath!
     - Subtle auto-sweep runs up to 3 times on idle desktop (`pointer: fine`); mobile shows *"Touch the photograph to see its drawing"* hint pill until first touch.
     - Water ripples (`uRip[10]`) react to pointer moves/clicks, plus gentle breathing zoom and drifting cloud shadows (`uClouds`), and `16%` scroll parallax on `.hero-media`.

3. **Studio Metric Band (`#studio`, `.band`)**
   - Full-height (`100svh`) parallax photograph (`hiren-garden-1080.webp`, `data-speed="0.12"`).
   - Bottom-left counter `3,000+` (`data-count="3000"`, `2.2s` ease-out quartic count-up) + `Projects since 1989`.

4. **Founder Introduction (`#founder`, `.founder`)**
   - Split grid (`1.1fr : 1fr`, `100svh` desktop; stacked on `< 900px`):
   - Left: B&W portrait of Hiren Patel (`hiren-portrait-1080.webp`) with subtle `0.08` parallax.
   - Right (`#493D51`): Uppercase Oxygen Mono quote *"“Designing a building is like creating a painting on a canvas.”"* + `Hiren Patel, founder`.

5. **Five Departments (`#departments`, `.hrun-depts`)**
   - Desktop: Pinned horizontal scroll-driven chapter track (`data-dwell="0.9"`, `data-move="0.9"`, `data-edge="0.55"`). Background paper colour smoothly interpolates (`#F4F9FD` → `#F7F1EE` → `#EFF3E6` → `#F4EFF6`), while `Visions` switches to `#0E0D10` dark night theme.
   - Fixed kicker `Departments` top-left (`mix-blend-mode: difference`).
   - Each chapter: SVG line-drawn pictogram (animated stroke-dashoffset masks + colour plates, replays on hover), counter `01 / 05` .. `05 / 05`, description line, `Open <dept>` fill button, `60vw × 58svh` tilted parallax photograph (`dch-img` with `Open` cursor mode), and giant `10.5vw` uppercase display title with letter-hop physics.
   - Clicking any department CTA or photograph opens the **Department Drawer** (`.dview`): clip-path expands seamlessly from the clicked photo's bounding rect to full screen, showing hero, `01 / HPAD` header, `2-column` gallery strip (3rd item full-width `16/7.5`), and `Enquire about <dept>` button.

6. **Selected Projects (`#work`, `.curve`)**
   - Purple (`#493D51`) pinned `100svh` **WebGL Curved Wall** (on desktop/capable browsers) with `.curve-flat` horizontal snap-scroll fallback on reduced motion / narrow mobile.
   - 6 featured projects rendered onto a cylindrical raytraced atlas with rounded corners, `Oxygen Mono` title left & code right underneath each photo, edge vignette (`mix(1, 0.5, ...)`), hover brightening, pointer hit-testing, and keyboard tab pill (`.curve-pill`).
   - Top-left `Selected work`, bottom-right `01 / 06` live counter, bottom centered `Explore all projects` outline pill.

7. **HPAD Learning (`#learning`, `.learn`)**
   - Two-column (`1fr : 1fr`) on `--ice`: left floating (`@keyframes learn-float` `7s`) desk artwork (`learn-studio-1080.webp`) with edge feather mask; right `HPAD Learning` in giant `--maroon` Oxygen Mono (with letter-hop), *"Learn at HPAD for free. For students only."*, and `Open HPAD Learning` fill button.

8. **HPA Realty Showcase (`#realty`, `.hrun-realty`)**
   - Pinned horizontal run:
     - Studio transition: `Hiren Patel Architects and Design` → `Hiren Patel Architects and Realty` with full-screen `hpad` → `hpar` clip-path mark wipe, *"Land, planned with the care of a drawing"*, and `Open HPA Realty`.
     - Followed by 3 full-screen horizontal panels (`.world`), each with `12%` horizontal parallax, `HPA Realty` top-left eyebrow, and bottom-left branded card:
       1. **Monkey Forest**: `#568043` card, `Poppins`, emblem + wordmark SVG, *"Sixty plots. One forest."*, `Book a visit` (`data-open="visit" data-place="mf"`), `Explore`.
       2. **A Note of Zen**: `#F0EFEF` card, `Switzer`, hairline SVG wordmark, *"Honest, quiet, alive."*, `Pre-book a visit` (`data-place="zen"`), `Explore`.
       3. **Museum of Dreams**: `#FDFBF7` card, `Work Sans`, lockup SVG, `Design visualisation` frosted tag top-right, *"Planted before it is built."*, `Book a viewing` (`data-place="mod"`), `Explore`.

9. **Places We Design and Build (`interlude` + `.hrun-construction`)**
   - Full-height `mf-lake-house-1080.webp` interlude (`"Places we design and build."`, `Book a visit`, `Open HPA Realty`).
   - Second pinned horizontal transition (`hpar` → `hpac` clip-path mark wipe): `Hiren Patel Architects and Realty` → `Hiren Patel Architects and Construction`, *"Design and build under one roof"*, `Open HPA Construction`.

10. **Construction Before & After & Turnkey Process (`#construction`, `.hpac`)**
    - Cream (`#F3EEE7`) background, `--plum` (`#563D40`) ink.
    - Header: `hpac` mark, Kumbh Sans display heading *"One name on the drawing and on the door."*, stat `15+ turnkey homes handed over / 2 on site now`.
    - **Before & After (`.ba`)**: Pinned scroll wipe across 3 `3:4` pairs (`ba1`, `ba2`, `ba3`). Desktop shows 3 side-by-side frames wiping sequentially from bottom (`clip-path: inset(100% 0 0 0)` → `inset(0% 0 0 0)`) with a glowing cream `.ba-edge` line and `On site` / `Handed over` opacity toggle. Mobile/portrait shows one frame at a time cross-fading between pairs.
    - **4-Step Turnkey Process (`.steps`)**: 4-column grid (2×2 on mobile) with animated SVG pictograms (`Drawings`, `Fixed 15% margin`, `Report every 15 days`, `Keys`) + `Start a turnkey project` CTA (`data-open="turnkey"`).

11. **Final Enquiry (`#enquire`, `.begin`)**
    - Full-height (`100svh`) `oxygen-garden-1080.webp` with `0.08` parallax, *"Begin with a conversation."*, 3 buttons (`Design a project`, `Visit a place`, `Build turnkey`), bottom-right `Oxygen, our studio, Ahmedabad`.

12. **Footer (`.ft`)**
    - Full-width watercolour (`watercolour-1080.webp`).
    - Row: `hpad` mark (`rotates -4deg` on hover), 9 editorial links (`Projects`, `Departments`, `Hiren Patel`, `Oxygen`, `Art`, `Visions`, `Learning`, `Career`, `Contact`), 5 family marks (`HPAR`, `HPAC`, `Monkey Forest`, `A Note of Zen`, `Museum of Dreams`).
    - Base bar: `© 2026 Hiren Patel Architects and Design`, `Media: marketing@hpad.co.in`, `Share`, `Back to top`, `Built by HPAD Visions`.

13. **Enquiry Sheet Modal (`#sheet`)**
    - Right slide-over drawer (`500px` wide on desktop; bottom sheet `rounded-t-[20px]` on mobile `<= 699px`), `#493D51` background, scrim overlay.
    - 3 tabs (`Design`, `Visit`, `Turnkey`) with keyboard arrow navigation, focus trap, Escape to close.
    - Validation: Name (`>= 2` chars), Phone (`>= 8` digits), optional Email format check, inline field errors clearing on input.
    - **Design**: multi-select scope chips (`Architecture`, `Interior`, `Landscape`, `Styling`, `Visions`), Name, Phone, City, Email, A few words, `Send to the studio` (`mailto:sales@hpad.co.in`).
    - **Visit**: single-select place chips (`Oxygen, the studio`, `Monkey Forest`, `A Note of Zen`, `Museum of Dreams` — each styled in its brand colours when checked!), Design Saturdays note + Google Maps directions link (shown when studio is selected; hides WhatsApp buttons for studio), `WhatsApp HPAD`, `WhatsApp Nirav`, `Email`.
    - **Turnkey**: single-select budget chips (`Under 1 cr`, `1 to 3 cr`, `3 to 5 cr`, `5 cr +`), Name, Phone, City of the plot, Email, `Begin with a conversation`.
    - **Confirmation screen (`.sent`)**: *"Almost there, <FirstName>."* — explicitly states *"Your note is ready in WhatsApp / your email app. It reaches us only when you press send there."* + `Back to the form`.

---

## 3. Custom Playful Interaction Layer (`play.js` & `sound.js`)
- Custom cursor on fine-pointer desktop: `6px` dot + lagging `36px` ring with context-aware modes (`link`, `view` pill with `Open` / `Learn`, `lens` with `First, a drawing`, `text` hidden).
- Magnetic pull (`0.22`–`0.32`) on buttons, header actions, and scroll cue.
- Rolling letter-by-letter hover effect (`.roll`) on buttons and links.
- 3D cursor tilt + specular radial sheen (`.tilt`) on department photographs.
- Tap ripple rings (`.tap-ring`) on pointer down.
- Web Audio sound engine (`sound.js`) with ambient section-aware playlists (`hpad`, `hpar`), SFX (`click`, `hover`, `open`, `close`, `paper`, `whoosh`, `chime`), and live FFT frequency-band equalizer bars in the header.
