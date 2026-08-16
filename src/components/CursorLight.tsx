import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export interface CursorLightProps {
  reducedMotion: boolean;
}

const FINE_DESKTOP_POINTER =
  "(min-width: 769px) and (hover: hover) and (pointer: fine)";

const positionSpring = {
  stiffness: 58,
  damping: 22,
  mass: 0.9,
} as const;

const opacitySpring = {
  stiffness: 130,
  damping: 24,
  mass: 0.5,
} as const;

export function CursorLight({ reducedMotion }: CursorLightProps) {
  const [hasFineDesktopPointer, setHasFineDesktopPointer] = useState(false);
  const hasPosition = useRef(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const targetOpacity = useMotionValue(0);

  const x = useSpring(pointerX, positionSpring);
  const y = useSpring(pointerY, positionSpring);
  const opacity = useSpring(targetOpacity, opacitySpring);

  useEffect(() => {
    const pointerQuery = window.matchMedia(FINE_DESKTOP_POINTER);
    const updatePointerSupport = () => setHasFineDesktopPointer(pointerQuery.matches);

    updatePointerSupport();
    pointerQuery.addEventListener("change", updatePointerSupport);

    return () => pointerQuery.removeEventListener("change", updatePointerSupport);
  }, []);

  useEffect(() => {
    if (reducedMotion || !hasFineDesktopPointer) {
      targetOpacity.jump(0);
      hasPosition.current = false;
      return;
    }

    const showAtPointer = (event: PointerEvent) => {
      if (!hasPosition.current) {
        pointerX.jump(event.clientX);
        pointerY.jump(event.clientY);
        x.jump(event.clientX);
        y.jump(event.clientY);
        hasPosition.current = true;
      } else {
        pointerX.set(event.clientX);
        pointerY.set(event.clientY);
      }

      targetOpacity.set(1);
    };

    const hide = () => targetOpacity.set(0);

    window.addEventListener("pointermove", showAtPointer, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);

    return () => {
      window.removeEventListener("pointermove", showAtPointer);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      targetOpacity.jump(0);
      hasPosition.current = false;
    };
  }, [
    hasFineDesktopPointer,
    opacity,
    pointerX,
    pointerY,
    reducedMotion,
    targetOpacity,
    x,
    y,
  ]);

  if (reducedMotion || !hasFineDesktopPointer) {
    return null;
  }

  return (
    <motion.div
      className="cursor-light"
      aria-hidden="true"
      style={{ x, y, opacity }}
      transformTemplate={(_, generatedTransform) =>
        `${generatedTransform} translate(-50%, -50%)`
      }
    />
  );
}

export default CursorLight;
