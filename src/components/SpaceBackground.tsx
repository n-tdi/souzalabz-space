import {
  motion,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";

export interface SpaceBackgroundProps {
  scrollProgress: MotionValue<number>;
  reducedMotion: boolean;
}

/**
 * Decorative, CSS-rendered space layers coordinated by one scroll timeline.
 * Star placement belongs in CSS so the first paint is deterministic.
 */
export function SpaceBackground({
  scrollProgress,
  reducedMotion,
}: SpaceBackgroundProps) {
  const farY = useTransform(scrollProgress, [0, 1], [0, -16]);
  const farOpacity = useTransform(scrollProgress, [0, 0.7, 1], [0.62, 0.46, 0.34]);

  const midX = useTransform(scrollProgress, [0, 1], [0, -8]);
  const midY = useTransform(scrollProgress, [0, 1], [0, -44]);
  const midOpacity = useTransform(scrollProgress, [0, 0.72, 1], [0.72, 0.5, 0.3]);

  const dustX = useTransform(scrollProgress, [0, 1], [0, 12]);
  const dustY = useTransform(scrollProgress, [0, 1], [0, -84]);
  const dustOpacity = useTransform(scrollProgress, [0, 0.66, 1], [0.48, 0.3, 0.1]);

  const atmosphereX = useTransform(scrollProgress, [0, 0.55, 1], [-10, 6, 12]);
  const atmosphereY = useTransform(scrollProgress, [0, 0.55, 1], [18, -2, -12]);
  const atmosphereScale = useTransform(scrollProgress, [0, 0.58, 1], [0.98, 1.04, 1.01]);
  const atmosphereOpacity = useTransform(
    scrollProgress,
    [0, 0.38, 0.72, 1],
    [0.08, 0.2, 0.15, 0.08],
  );

  const vignetteOpacity = useTransform(scrollProgress, [0, 0.7, 1], [0.18, 0.27, 0.32]);

  return (
    <div className="space-background" aria-hidden="true">
      <div className="space-background__base" />

      <motion.div
        className="space-background__layer space-background__far far-stars"
        style={
          reducedMotion
            ? undefined
            : ({ y: farY, "--scroll-opacity": farOpacity } as MotionStyle)
        }
      />

      <motion.div
        className="space-background__layer space-background__atmosphere atmosphere-layer"
        style={
          reducedMotion
            ? undefined
            : ({
                x: atmosphereX,
                y: atmosphereY,
                scale: atmosphereScale,
                "--scroll-opacity": atmosphereOpacity,
              } as MotionStyle)
        }
      />

      <motion.div
        className="space-background__layer space-background__mid mid-stars"
        style={
          reducedMotion
            ? undefined
            : ({
                x: midX,
                y: midY,
                "--scroll-opacity": midOpacity,
              } as MotionStyle)
        }
      />

      <motion.div
        className="space-background__layer space-background__dust foreground-dust"
        style={
          reducedMotion
            ? undefined
            : ({
                x: dustX,
                y: dustY,
                "--scroll-opacity": dustOpacity,
              } as MotionStyle)
        }
      />

      <motion.div
        className="space-background__layer space-background__vignette vignette-layer"
        style={
          reducedMotion
            ? undefined
            : ({ "--scroll-opacity": vignetteOpacity } as MotionStyle)
        }
      />
    </div>
  );
}

export default SpaceBackground;
