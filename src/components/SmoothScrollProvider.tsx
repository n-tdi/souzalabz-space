import type { PropsWithChildren } from "react";
import { ReactLenis } from "lenis/react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function SmoothScrollProvider({ children }: PropsWithChildren) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        autoRaf: !reducedMotion,
        lerp: reducedMotion ? 1 : 0.085,
        respectReducedMotion: true,
        smoothWheel: !reducedMotion,
        syncTouch: false,
        wheelMultiplier: 0.92,
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default SmoothScrollProvider;
