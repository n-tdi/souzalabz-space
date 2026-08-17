# SouzaLabz space

A cinematic, single-page holding site for the next phase of SouzaLabz. The experience uses a restrained CSS-rendered space environment, scroll-linked depth, and an intentionally quiet destination section.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Motion for React
- Lenis
- Vitest + Testing Library

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

## Motion architecture

The primary composition is a native sticky section. A section-scoped Motion `scrollYProgress` value drives the wordmark, message, atmosphere, and deterministic CSS star layers. A shorter second timeline carries the finished message left through a typographic side pan before the destination section enters from the right. Lenis only smooths native document scrolling while full motion is allowed.

The reduced-motion experience replaces the long sticky sequence with two static poster-like viewports. The preference is subscribed live, and Lenis disables smoothing and its animation loop while reduction is active. Touch layouts use fewer visual layers, a shorter sequence, no cursor light, and larger destination targets. Short landscape and high-zoom viewports also fall back to the unclipped poster composition.
