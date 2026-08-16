# SouzaLabz — Deep Space Landing Page

## Purpose

Create a studio-grade SouzaLabz landing page that communicates one thing clearly:

**Things are changing. Stay tuned.**

The page should feel cinematic, modern, technical, minimal, and expensive.

The deep-space theme is a **visual environment**, not a narrative device. Do not turn the site into a fake spaceship interface, mission-control screen, sci-fi story, or themed UI.

The sophistication should come from:

- scale
- typography
- depth
- lighting
- negative space
- scroll choreography
- subtle interaction
- strong composition

Not from sci-fi terminology.

---

# Core Experience

The page begins almost completely dark.

A huge `SOUZALABZ` wordmark sits in a sparse, deep-space environment.

The visitor should immediately feel:
- scale
- distance
- calm
- precision
- anticipation

As the user scrolls, the composition begins to move in depth.

The wordmark slowly recedes.

Background stars move at different speeds.

Soft atmospheric light begins to appear.

The page should feel like the camera is moving through one continuous environment rather than scrolling through disconnected sections.

Eventually the motion resolves into the central message:

# THINGS ARE CHANGING.

`SouzaLabz is entering its next phase.`

**Stay tuned.**

After this reveal, the site becomes calmer.

The final portion contains simple, high-quality links to:

- Telegram
- Cults3D

The page should finish quietly.

---

# Creative Principles

## 1. Space is visual, not textual

The site may look like deep space, but the copy should remain grounded in SouzaLabz.

Avoid words and concepts such as:

- signal
- transmission
- void
- incoming
- mission
- command
- spacecraft
- telemetry
- coordinates
- launch sequence
- orbital station
- system online
- frequency
- beacon

Do not invent lore.

Do not pretend the website is a computer aboard a spaceship.

---

## 2. Minimal copy

There is intentionally very little text.

The design should not compensate by filling the page with decorative copy.

Small labels may be used, but they should refer to real brand concepts.

Acceptable examples:

- `SOUZALABZ / 2026`
- `OPEN SOURCE EUC DESIGN`
- `NEXT PHASE`
- `REBUILDING`
- `STAY TUNED`
- `BOSTON, MA`
- `DESIGN / ENGINEERING`
- `ELECTRIC UNICYCLING`
- `OPEN SOURCE`

Prefer one or two of these rather than displaying all of them.

---

## 3. One continuous composition

Avoid building the page as:

- hero
- feature section
- cards
- CTA
- footer

Instead, the user should feel like they are moving through one evolving visual composition.

Sections may exist in the DOM for structure, but the visual experience should remain continuous.

---

# Recommended Stack

## Core

- React
- TypeScript
- Tailwind CSS
- Motion for React
- Lenis

## Additional component library

Use **Magic UI** selectively.

Good candidates:

- Particles
- Meteors, only if extremely subtle
- Orbiting Circles
- Backlight
- Noise Texture
- Animated Grid Pattern / Flickering Grid, only if heavily restrained

Magic UI should provide primitives, not determine the site's look.

Use at most 1–3 Magic UI components.

Restyle everything.

The finished page should not look recognizable as a Magic UI example.

---

# Animation Responsibilities

Keep the stack simple.

## Lenis

Use Lenis only for:

- smooth scroll feel
- controlled scrolling behavior

Do not make Lenis responsible for visual effects.

## Motion

Use Motion for:

- scroll-linked transforms
- parallax
- opacity
- scale
- depth movement
- reveals
- pointer interactions
- hover interactions
- springs

Useful APIs:

- `useScroll`
- `useTransform`
- `useSpring`
- `useMotionValue`
- `useInView`

## CSS

Use CSS for:

- stars
- gradients
- masks
- grain
- vignette
- atmospheric glow
- typography
- compositing

Do not add GSAP unless there is a concrete technical reason.

Do not default to Three.js.

A highly polished 2D composition with convincing depth is preferred over unnecessary 3D complexity.

---

# Visual Direction

## Background

Base color:

`#030407`

Secondary dark:

`#080A10`

The page should never become bright.

Keep the background overwhelmingly black.

---

## Light

Use light sparingly.

Possible accent colors:

- cold white
- pale blue
- extremely muted cyan
- small traces of ultraviolet

Avoid obvious neon.

Avoid large colorful gradients.

Lighting should feel distant and atmospheric.

---

## Stars

The star field should be sparse.

Use multiple depth layers:

### Far layer

- tiny
- dim
- almost static

### Mid layer

- slightly brighter
- subtle movement

### Foreground particles

- very sparse
- soft
- move faster than far stars
- occasional larger point or blur

Do not create a dense screensaver-like star field.

---

## Atmosphere

Use a few large blurred radial gradients to suggest distant light.

These should be:

- extremely soft
- large
- low opacity
- slow moving

They should create depth without looking like generic SaaS gradient blobs.

---

## Grain

Add a fixed low-opacity grain/noise layer.

Purpose:

- prevent gradients from looking sterile
- add texture
- create a more cinematic finish

Keep it subtle.

---

## Vignette

A soft vignette may be used to:

- keep attention near the center
- add depth
- make bright particles feel more distant

Do not make the corners visibly blackened.

---

# Typography

Typography is one of the most important parts of the site.

Use a modern geometric or grotesk sans-serif.

The site should rely heavily on contrast between:

- enormous display text
- very small supporting text

---

## Main wordmark

`SOUZALABZ`

Desktop:

- approximately 12vw–18vw
- uppercase
- tight line height
- may extend beyond viewport edges
- may crop slightly

The oversized wordmark should feel intentional and architectural.

It should not have:
- glow
- neon outlines
- glitch constantly applied
- chrome effects

Clean typography is stronger.

---

## Main message

`THINGS ARE CHANGING.`

This should be the narrative center of the page.

Desktop:

- approximately 5vw–8vw
- high contrast
- strong spacing
- large negative space around it

Supporting text:

`SouzaLabz is entering its next phase.`

Then:

`Stay tuned.`

---

## Small labels

Use labels sparingly.

Possible treatment:

- 10–12px
- uppercase
- increased tracking
- muted white
- thin separators

Examples:

`SOUZALABZ / 2026`

`OPEN SOURCE EUC DESIGN`

`NEXT PHASE`

These should feel like editorial labels, not fake telemetry.

---

# Page Flow

# 1. Opening Frame

The first frame should load quickly and immediately look finished.

Black space.

Sparse stars.

Subtle atmosphere.

Huge:

# SOUZALABZ

Small supporting line:

`OPEN SOURCE EUC DESIGN`

Optional:

`SOUZALABZ / 2026`

A minimal scroll cue may appear.

Examples:

`SCROLL`

or simply:

`↓`

Avoid themed phrases.

---

# 2. Depth Transition

This is the primary interactive sequence.

Create a sticky section approximately:

`180vh–240vh`

depending on viewport size.

As the user scrolls:

- SouzaLabz wordmark slowly shrinks
- wordmark moves slightly away from camera
- opacity lowers gradually
- star layers move at different speeds
- foreground dust moves faster
- atmospheric light shifts
- a faint large shape / glow becomes visible
- negative space increases
- visual density decreases

The effect should feel like moving deeper through space.

It should not look like hyperspace.

Avoid streaking stars everywhere.

Avoid dramatic warp-speed effects.

---

# 3. Text Reveal

As the first composition recedes, reveal:

# THINGS ARE CHANGING.

The text may begin:

- slightly dim
- slightly blurred
- slightly offset
- slightly smaller

Then resolve into crisp type.

Supporting copy appears afterward:

`SouzaLabz is entering its next phase.`

**Stay tuned.**

The final state should be completely stable.

Do not continuously animate the main copy once it has resolved.

---

# 4. Quiet Transition

After the main message, reduce movement.

This section should feel calmer than everything before it.

Possible visual elements:

- one distant light source
- a single large soft ring
- very sparse stars
- nearly static background
- slow atmosphere drift

This creates contrast and makes the earlier animation feel more deliberate.

---

# 5. Links

Heading:

# UNTIL THEN, FIND US HERE.

Then two large links:

## TELEGRAM

`Community / updates / conversation`

`↗`

## CULTS3D

`Models / downloads / open-source work`

`↗`

These should not look like conventional buttons.

Prefer:

- oversized text
- thin separators
- subtle hover shift
- arrow motion
- faint light response
- strong spacing

Possible layout:

Desktop:
- two rows
- full width
- each separated by a hairline

or:

- two large side-by-side typographic blocks

Mobile:
- stacked

---

# Link Interaction

On hover:

- arrow moves 4–8px
- text shifts very slightly
- hairline brightens
- background glow increases subtly

Avoid:

- large scaling
- bouncing
- strong magnetic effects
- neon button outlines

Keyboard focus must remain obvious.

---

# 6. Ending

End with near-total darkness.

Small text:

`SOUZALABZ / 2026`

Optional:

`BOSTON, MA`

No conventional multi-column footer.

No newsletter.

No social icon grid.

No excessive legal copy unless required.

---

# Pointer Interaction

Desktop only.

Use a very soft cursor-follow light.

Characteristics:

- radius approximately 300–500px
- extremely low opacity
- smooth spring movement
- affects atmosphere more than content

Potentially add a tiny amount of scene parallax.

Maximum movement should remain small.

The page should not feel like every object is attached to the cursor.

Disable on:

- touch
- coarse pointers
- reduced-motion mode

---

# Motion Language

The whole site should follow one movement language.

## Environmental movement

Slow.

Smooth.

Cinematic.

Almost imperceptible when idle.

## User interactions

Faster.

Approximately 180–350ms.

Clean.

Precise.

## Scroll movement

Continuous.

No bouncing.

No overshoot.

No random entrance directions.

The page should feel like one camera moving through a large space.

---

# Mobile

Mobile must be intentionally designed.

Do not simply scale desktop down.

Mobile changes should include:

- fewer stars
- fewer particles
- no cursor interaction
- shorter sticky sequences
- less atmospheric blur
- simpler parallax
- slightly more immediately readable typography
- large tap targets

The page should remain cinematic without making the user scroll through several screens just to reveal one sentence.

Use `svh` / `dvh` thoughtfully.

---

# Reduced Motion

Reduced-motion mode must be fully designed.

When `prefers-reduced-motion: reduce`:

- disable Lenis smoothing
- remove cursor-follow effects
- remove continuous ambient motion
- remove large parallax sequences
- remove long scroll-driven transforms
- show the composition in a clean static form
- use simple opacity reveals if needed

The result should feel like a premium static poster version of the site.

---

# Performance

Performance is part of the art direction.

A smooth restrained page looks more premium than a complicated page that drops frames.

Rules:

- animate `transform` and `opacity`
- avoid animating layout
- avoid excessive filters
- avoid many large moving blurs
- avoid React state updates during scroll
- use MotionValues
- reduce particle count on mobile
- lazy-load anything heavy
- pause ambient animation when page is hidden
- cap canvas DPR if canvas is used
- avoid unnecessary WebGL

Target:

- smooth trackpad scrolling
- smooth mobile scrolling
- no visible layout shift
- quick initial render
- no obvious frame drops

---

# Accessibility

Use:

- semantic `main`
- semantic `section`
- real anchors for links
- visible focus styles
- strong contrast
- decorative layers excluded from accessibility tree
- reduced-motion handling

Do not place required content only inside a canvas.

Do not break browser scrolling behavior.

---

# Suggested Structure

```text
src/
  components/
    space/
      SpaceBackground.tsx
      StarField.tsx
      Atmosphere.tsx
      GrainOverlay.tsx
      CursorLight.tsx
    sections/
      Hero.tsx
      DepthTransition.tsx
      MainMessage.tsx
      Destinations.tsx
      EndFrame.tsx
    ui/
      ExternalLink.tsx
      SmallLabel.tsx
      ScrollCue.tsx
  providers/
    SmoothScrollProvider.tsx
  hooks/
    usePointerParallax.ts
  styles/
    globals.css
  App.tsx
```

Do not create components purely for organizational perfection.

Keep the implementation understandable.

---

# Things To Avoid

Do not create:

- a fake terminal
- a fake spacecraft HUD
- mission-control graphics
- fake coordinates
- radar screens
- fake system status readouts
- fake commands
- sci-fi storytelling
- excessive glitching
- neon cyberpunk
- purple SaaS gradients
- glassmorphism cards
- generic rounded CTA buttons
- starfield overload
- astronaut stock imagery
- planets floating beside each section
- 3D objects just because Three.js exists
- a conventional SaaS section structure
- a component-demo aesthetic

---

# Final Copy Direction

## Hero

**SOUZALABZ**

`OPEN SOURCE EUC DESIGN`

## Main

**THINGS ARE CHANGING.**

`SouzaLabz is entering its next phase.`

**Stay tuned.**

## Links

**UNTIL THEN, FIND US HERE.**

**TELEGRAM ↗**

**CULTS3D ↗**

## End

`SOUZALABZ / 2026`

---

# Definition of Done

The project is complete when:

- the first viewport immediately feels custom;
- the deep-space aesthetic is obvious without relying on themed copy;
- the wordmark has strong visual presence;
- scrolling feels like movement through one environment;
- the main message is clear;
- the design becomes calmer after the main reveal;
- Telegram and Cults3D are easy to find;
- no part of the site feels like a generic UI kit;
- mobile feels intentionally composed;
- reduced-motion mode looks complete;
- performance remains smooth;
- visual restraint is maintained;
- the overall impression is SouzaLabz evolving, not SouzaLabz pretending to be a spaceship.
