# SouzaLabz Landing Page — Coding Agent Implementation Steps

Read `ideas.md` completely before beginning.

Treat it as the visual and interaction source of truth.

The core instruction is:

**Create a studio-grade deep-space SouzaLabz landing page without sci-fi roleplay, fake telemetry, fake mission-control language, or generic component-demo styling.**

---

# Phase 1 — Inspect Existing Project

- [ ] Inspect the complete repository structure.
- [ ] Identify the current React framework/build tool.
- [ ] Identify whether TypeScript is already configured.
- [ ] Identify whether Tailwind is already configured.
- [ ] Inspect global styles.
- [ ] Inspect routing.
- [ ] Inspect current layout components.
- [ ] Find existing SouzaLabz logos, wordmarks, icons, and brand assets.
- [ ] Find existing Telegram URL.
- [ ] Find existing Cults3D URL.
- [ ] Identify current dependencies.
- [ ] Preserve useful existing structure.
- [ ] Do not migrate frameworks without a strong technical reason.
- [ ] Do not invent URLs.
- [ ] Do not delete assets before confirming they are unused.

---

# Phase 2 — Establish Dependencies

- [ ] Install/configure Motion for React if missing.
- [ ] Install/configure the current `lenis` package if missing.
- [ ] Use Lenis's current React integration.
- [ ] Do not use the archived `react-lenis` package.
- [ ] Add Magic UI components individually only when needed.
- [ ] Do not import a large component library bundle unnecessarily.
- [ ] Do not install GSAP.
- [ ] Do not install Three.js / React Three Fiber during initial implementation.
- [ ] Only add another dependency when it solves a specific problem that cannot be handled cleanly by the chosen stack.

---

# Phase 3 — Global Visual Foundation

- [ ] Set global page background to near black.
- [ ] Prevent white flashes during initial load.
- [ ] Define design tokens using CSS variables.
- [ ] Define:
  - [ ] primary background
  - [ ] elevated background
  - [ ] primary text
  - [ ] muted text
  - [ ] hairline border
  - [ ] cold accent
  - [ ] optional violet accent
  - [ ] section spacing
- [ ] Establish typography system.
- [ ] Define display typography.
- [ ] Define body typography.
- [ ] Define small editorial label typography.
- [ ] Add accessible selection styles.
- [ ] Add keyboard focus styles.
- [ ] Establish clear z-index layers.

Recommended layer order:

1. base background
2. far stars
3. atmosphere
4. mid-depth stars
5. foreground particles
6. page content
7. grain
8. cursor lighting / overlays

---

# Phase 4 — Smooth Scroll

- [ ] Create `SmoothScrollProvider`.
- [ ] Initialize Lenis using current recommended React integration.
- [ ] Keep the browser document naturally scrollable.
- [ ] Do not implement transform-based fake scrolling.
- [ ] Use conservative smoothing.
- [ ] Disable smooth scrolling when reduced motion is enabled.
- [ ] Confirm keyboard scrolling still works.
- [ ] Confirm wheel scrolling works.
- [ ] Confirm trackpad scrolling works.
- [ ] Confirm touch scrolling works.
- [ ] Confirm browser back/forward behavior is normal.
- [ ] Confirm resize/orientation changes do not break scroll.

---

# Phase 5 — Build Space Background

Create a reusable `SpaceBackground`.

Start without WebGL.

## Base

- [ ] Add near-black background.
- [ ] Add subtle large radial gradients.
- [ ] Keep atmosphere low-opacity.

## Far Stars

- [ ] Add sparse far stars.
- [ ] Make them tiny and dim.
- [ ] Keep them almost static.

## Mid Stars

- [ ] Add fewer slightly brighter stars.
- [ ] Use restrained movement.

## Foreground Dust

- [ ] Add a very small number of larger/softer points.
- [ ] Move these more than the background.
- [ ] Keep visual density low.

## Grain

- [ ] Add fixed grain/noise overlay.
- [ ] Keep opacity very low.
- [ ] Set `pointer-events: none`.

## Vignette

- [ ] Add subtle vignette.
- [ ] Avoid visibly black corners.

## Quality

- [ ] Ensure decorative layers do not affect document layout.
- [ ] Ensure decorative layers are ignored by assistive technology.
- [ ] Reduce visual complexity on mobile.

---

# Phase 6 — Hero

Create the opening composition.

- [ ] Use roughly `100svh`–`120svh`.
- [ ] Display huge `SOUZALABZ` typography.
- [ ] Allow intentional cropping on large desktop screens.
- [ ] Keep typography clean.
- [ ] Do not add permanent glow.
- [ ] Do not add permanent glitch.
- [ ] Add small supporting text:
  - [ ] `OPEN SOURCE EUC DESIGN`
- [ ] Optionally add:
  - [ ] `SOUZALABZ / 2026`
- [ ] Add minimal scroll cue:
  - [ ] `SCROLL`
  - [ ] or `↓`
- [ ] Add subtle Motion entry animation.
- [ ] Keep entry animation short.
- [ ] Do not block interaction with a fake loading screen.

---

# Phase 7 — Desktop Pointer Depth

- [ ] Create subtle cursor-light effect.
- [ ] Use MotionValues or refs rather than React state per frame.
- [ ] Smooth using Motion spring behavior.
- [ ] Keep radius approximately 300–500px.
- [ ] Keep opacity very low.
- [ ] Add small parallax movement to a limited number of visual layers.
- [ ] Keep maximum offsets small.
- [ ] Disable on touch.
- [ ] Disable for coarse pointers.
- [ ] Disable for reduced-motion users.

---

# Phase 8 — Main Scroll Transition

This is the most important animation sequence.

Create `DepthTransition`.

- [ ] Build a sticky scroll section.
- [ ] Start around `180vh–240vh` on desktop.
- [ ] Use a shorter range on mobile.
- [ ] Scope `useScroll` to the transition section.
- [ ] Derive scene motion from `scrollYProgress`.
- [ ] Use Motion `useTransform`.

Map scroll progress to:

- [ ] wordmark scale
- [ ] wordmark vertical position
- [ ] wordmark opacity
- [ ] far-star position
- [ ] mid-star position
- [ ] foreground particle position
- [ ] atmosphere position
- [ ] atmosphere opacity
- [ ] vignette strength

The scene should imply depth.

Do not simulate warp speed.

Do not create heavy star streaks.

Do not turn the transition into a visual-effects showcase.

Everything should feel like one coordinated camera move.

---

# Phase 9 — Main Message

Create `MainMessage`.

Primary content:

# THINGS ARE CHANGING.

`SouzaLabz is entering its next phase.`

**Stay tuned.**

- [ ] Place this near the end of the main scroll transition.
- [ ] Reveal the headline first.
- [ ] Reveal supporting copy second.
- [ ] Optionally begin headline slightly blurred.
- [ ] Optionally begin headline slightly offset.
- [ ] Resolve to sharp stable typography.
- [ ] Stop animating once fully visible.
- [ ] Maintain generous negative space.
- [ ] Do not surround it with fake sci-fi labels.
- [ ] If using small copy nearby, keep it brand-grounded:
  - [ ] `NEXT PHASE`
  - [ ] `SOUZALABZ / 2026`
  - [ ] `REBUILDING`
- [ ] Use no more than one of those unless composition clearly benefits.

---

# Phase 10 — Calm the Scene

After the main reveal, intentionally reduce visual activity.

- [ ] Reduce star movement.
- [ ] Reduce particle density.
- [ ] Lower atmosphere motion.
- [ ] Increase negative space.
- [ ] Keep only one or two subtle visual anchors.
- [ ] Consider one soft distant light or thin ring.
- [ ] Do not immediately introduce another large animation sequence.

The contrast between movement and stillness should be obvious.

---

# Phase 11 — Destination Links

Create `Destinations`.

Heading:

# UNTIL THEN, FIND US HERE.

Links:

## TELEGRAM

Secondary:
`Community / updates / conversation`

## CULTS3D

Secondary:
`Models / downloads / open-source work`

Implementation:

- [ ] Use the real Telegram URL discovered in the project.
- [ ] Use the real Cults3D URL discovered in the project.
- [ ] If either is unavailable, leave a clearly marked TODO rather than inventing a URL.
- [ ] Use actual `<a>` elements.
- [ ] Use safe external-link attributes.
- [ ] Make each row a large hit target.
- [ ] Use thin dividers.
- [ ] Use large typography.
- [ ] Add `↗`.
- [ ] Animate arrow 4–8px on hover.
- [ ] Slightly brighten border/text on hover.
- [ ] Optionally add faint local glow.
- [ ] Keep the animation quick and precise.
- [ ] Create clear keyboard focus state.

Do not use:

- [ ] generic pill buttons
- [ ] glass cards
- [ ] giant glowing borders
- [ ] gradient CTAs

---

# Phase 12 — End Frame

- [ ] Fade visual density toward black.
- [ ] Add small:
  - [ ] `SOUZALABZ / 2026`
- [ ] Optionally add:
  - [ ] `BOSTON, MA`
- [ ] Avoid conventional multi-column footer.
- [ ] Avoid unnecessary navigation.
- [ ] Keep final viewport quiet.

---

# Phase 13 — Magic UI Review

Do this only after the core custom composition is complete.

- [ ] Review whether Magic UI is even needed.
- [ ] If useful, choose at most 1–3 primitives.
- [ ] Good candidates:
  - [ ] Particles
  - [ ] restrained Meteors
  - [ ] Orbiting Circles
  - [ ] Backlight
  - [ ] Noise Texture
- [ ] Restyle them completely.
- [ ] Remove anything that feels recognizable as a component-library demo.
- [ ] Do not allow Magic UI components to define section layout.
- [ ] Prefer deleting an effect over keeping a mediocre one.

---

# Phase 14 — Typography Polish

- [ ] Tune hero wordmark size at each breakpoint.
- [ ] Tune tracking.
- [ ] Tune line height.
- [ ] Check intentional cropping.
- [ ] Ensure main message has enough empty space.
- [ ] Ensure support text is not too small.
- [ ] Ensure small labels remain readable.
- [ ] Check optical alignment rather than relying only on mathematical centering.

---

# Phase 15 — Reduced Motion

Implement complete reduced-motion behavior.

When `prefers-reduced-motion: reduce`:

- [ ] disable Lenis
- [ ] disable cursor light
- [ ] disable pointer parallax
- [ ] stop ambient star movement
- [ ] stop continuous loops
- [ ] reduce sticky-scroll duration
- [ ] remove large parallax transforms
- [ ] replace complex reveal with simple opacity transitions
- [ ] ensure every piece of text remains available
- [ ] ensure links remain in normal flow

Reduced-motion mode should look intentional.

---

# Phase 16 — Mobile

Test and redesign where necessary.

- [ ] Test narrow phone.
- [ ] Test large phone.
- [ ] Test tablet portrait.
- [ ] Test tablet landscape.
- [ ] Reduce star count.
- [ ] Reduce particle count.
- [ ] Reduce blur cost.
- [ ] Remove cursor effects.
- [ ] Shorten sticky animation.
- [ ] Ensure main message is visible without excessive scrolling.
- [ ] Recompose hero typography.
- [ ] Ensure large links are comfortable to tap.
- [ ] Ensure no horizontal overflow.
- [ ] Use `svh` / `dvh` where appropriate.

Do not treat mobile as scaled-down desktop.

---

# Phase 17 — Performance

Profile after visual implementation.

- [ ] Run browser performance recording while scrolling.
- [ ] Remove high-frequency `setState`.
- [ ] Use MotionValues.
- [ ] Prefer transforms.
- [ ] Prefer opacity.
- [ ] Reduce animated blur.
- [ ] Reduce moving box shadows.
- [ ] Reduce backdrop filters.
- [ ] Ensure particles do not trigger layout.
- [ ] Pause ambient animation when document is hidden.
- [ ] Lazy-load expensive modules.
- [ ] Cap DPR if using canvas.
- [ ] Confirm font loading does not create major layout shift.
- [ ] Confirm no main-thread spikes occur during scroll.
- [ ] Test on mobile hardware or throttled environment.

Prioritize stable smoothness over effect quantity.

---

# Phase 18 — Accessibility

- [ ] Use semantic `main`.
- [ ] Use meaningful section structure.
- [ ] Ensure all destinations are real links.
- [ ] Verify keyboard navigation.
- [ ] Verify visible focus.
- [ ] Verify text contrast.
- [ ] Hide decorative stars/particles from accessibility tree.
- [ ] Ensure no required text exists only in canvas.
- [ ] Verify reduced-motion behavior.
- [ ] Verify browser zoom.
- [ ] Verify page remains usable without hover.

---

# Phase 19 — Remove Themed Sci-Fi Language

Search the complete repository for introduced copy.

Remove or replace any decorative copy containing concepts such as:

- [ ] signal
- [ ] transmission
- [ ] void
- [ ] incoming
- [ ] mission
- [ ] command
- [ ] coordinates
- [ ] frequency
- [ ] beacon
- [ ] telemetry
- [ ] launch
- [ ] spacecraft
- [ ] system online

The deep-space visual environment should carry the theme.

The copy should remain SouzaLabz.

---

# Phase 20 — Art Direction Cleanup

Review the entire page as one composition.

Remove anything that feels like:

- [ ] generic SaaS
- [ ] cyberpunk
- [ ] fake spaceship UI
- [ ] component-library demo
- [ ] overdone particle website
- [ ] game menu
- [ ] template landing page

Specifically remove:

- [ ] unnecessary cards
- [ ] unnecessary borders
- [ ] unnecessary glow
- [ ] unnecessary labels
- [ ] unnecessary text
- [ ] unnecessary continuous animations

Ask of every element:

**Does this improve scale, depth, typography, lighting, motion, or SouzaLabz identity?**

If not, remove it.

---

# Phase 21 — Final QA

- [ ] Test desktop Chrome.
- [ ] Test desktop Firefox.
- [ ] Test Safari if available.
- [ ] Test mobile Chrome.
- [ ] Test mobile Safari if available.
- [ ] Test mouse.
- [ ] Test trackpad.
- [ ] Test keyboard.
- [ ] Test touch.
- [ ] Test reduced motion.
- [ ] Check all external links.
- [ ] Check console.
- [ ] Run lint.
- [ ] Run typecheck.
- [ ] Run production build.
- [ ] Fix all errors.
- [ ] Resolve meaningful warnings.

---

# Completion Criteria

The build is finished when:

- [ ] the first screen instantly feels premium and custom;
- [ ] deep space is communicated visually rather than through cheesy language;
- [ ] the oversized SouzaLabz wordmark is the opening focal point;
- [ ] scroll produces convincing depth;
- [ ] `THINGS ARE CHANGING.` is the clear central message;
- [ ] the experience becomes intentionally calmer after that reveal;
- [ ] Telegram and Cults3D are obvious and accessible;
- [ ] there is no fake mission-control UI;
- [ ] there is no generic SaaS styling;
- [ ] there is no obvious component-library styling;
- [ ] mobile feels intentionally art-directed;
- [ ] reduced-motion mode is complete;
- [ ] the page remains smooth;
- [ ] visual restraint is preserved.

---

# Completion Report Expected From Coding Agent

At the end, provide:

- [ ] summary of what was built
- [ ] files added
- [ ] files modified
- [ ] explanation of scroll/animation architecture
- [ ] libraries/components actually used
- [ ] any intentionally deferred ideas
- [ ] lint result
- [ ] typecheck result
- [ ] production build result
