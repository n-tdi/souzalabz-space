import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface LateralTransitionProps {
  reducedMotion: boolean;
}

/** A short, scroll-linked side pan that bridges the message and destinations. */
export function LateralTransition({ reducedMotion }: LateralTransitionProps) {
  const transitionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: transitionRef,
    offset: ["start end", "end start"],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], ["15vw", "-18vw"]);
  const lightX = useTransform(scrollYProgress, [0, 1], ["10vw", "-14vw"]);
  const starsX = useTransform(scrollYProgress, [0, 1], ["2vw", "-4vw"]);
  const ruleX = useTransform(scrollYProgress, [0, 1], ["6vw", "-6vw"]);

  return (
    <section
      ref={transitionRef}
      className={`lateral-transition${reducedMotion ? " is-reduced" : ""}`}
      aria-hidden="true"
    >
      <motion.div
        className="lateral-transition__light"
        style={reducedMotion ? undefined : { x: lightX }}
      />
      <motion.div
        className="lateral-transition__stars"
        style={reducedMotion ? undefined : { x: starsX }}
      />

      <div className="lateral-transition__track-shell">
        <motion.div
          className="lateral-transition__track"
          style={reducedMotion ? undefined : { x: trackX }}
        >
          <span>SOUZALABZ</span>
          <span>SOUZALABZ</span>
        </motion.div>
      </div>

      <motion.div
        className="lateral-transition__rule"
        style={reducedMotion ? undefined : { x: ruleX }}
      />
    </section>
  );
}

export default LateralTransition;
