import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { SpaceBackground } from "./SpaceBackground";

interface DepthTransitionProps {
  reducedMotion: boolean;
}

interface HeroProps {
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function Hero({ progress, reducedMotion }: HeroProps) {
  const scale = useTransform(progress, [0, 0.13, 0.62], [1, 1, 0.42]);
  const y = useTransform(progress, [0, 0.62], [0, -72]);
  const opacity = useTransform(progress, [0, 0.24, 0.59], [1, 1, 0]);
  const supportingOpacity = useTransform(
    progress,
    [0, 0.08, 0.28],
    [1, 1, 0],
  );

  return (
    <motion.div
      className="hero-stage"
      style={
        reducedMotion
          ? undefined
          : ({ scale, y, "--scroll-opacity": opacity } as MotionStyle)
      }
    >
      <motion.div
        className="hero-stage__entry"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero-wordmark" aria-label="SouzaLabz">
          SOUZALABZ
        </p>
      </motion.div>

      <motion.div
        className="hero-support"
        style={
          reducedMotion
            ? undefined
            : ({ "--scroll-opacity": supportingOpacity } as MotionStyle)
        }
      >
        <p className="editorial-label">OPEN SOURCE EUC DESIGN</p>
        <div className="scroll-cue" aria-hidden="true">
          <span>SCROLL</span>
          <span className="scroll-cue__track">
            <span className="scroll-cue__line" />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MainMessage({ progress, reducedMotion }: HeroProps) {
  const opacity = useTransform(
    progress,
    [0.44, 0.64, 0.88, 1],
    [0, 1, 1, 0.32],
  );
  const x = useTransform(progress, [0.78, 1], [0, -72]);
  const y = useTransform(progress, [0.44, 0.67], [54, 0]);
  const scale = useTransform(progress, [0.44, 0.67], [0.965, 1]);
  const supportOpacity = useTransform(progress, [0.61, 0.76], [0, 1]);
  const supportY = useTransform(progress, [0.61, 0.76], [18, 0]);

  return (
    <motion.div
      id="next-phase"
      className="main-message-stage"
      style={
        reducedMotion
          ? undefined
          : ({ x, y, scale, "--scroll-opacity": opacity } as MotionStyle)
      }
    >
      <div className="main-message">
        <p className="editorial-label main-message__label">NEXT PHASE</p>
        <h1 className="main-message__headline">
          <span>THINGS ARE</span>
          <span>CHANGING.</span>
        </h1>

        <motion.div
          className="main-message__support"
          style={
            reducedMotion
              ? undefined
              : ({
                  y: supportY,
                  "--scroll-opacity": supportOpacity,
                } as MotionStyle)
          }
        >
          <p>SouzaLabz is entering its next phase.</p>
          <p className="main-message__stay">Stay tuned.</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function DepthTransition({ reducedMotion }: DepthTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const chromeOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5],
    [1, 0.74, 0],
  );

  return (
    <section
      ref={sectionRef}
      className={`depth-transition${reducedMotion ? " is-reduced" : ""}`}
      aria-label="SouzaLabz next phase"
    >
      <div className="depth-transition__sticky">
        <SpaceBackground
          scrollProgress={scrollYProgress}
          reducedMotion={reducedMotion}
        />

        <motion.div
          className="scene-chrome"
          style={
            reducedMotion
              ? undefined
              : ({ "--scroll-opacity": chromeOpacity } as MotionStyle)
          }
        >
          <img
            className="scene-chrome__mark"
            src="/tech/SouzaLabzSZLZ-NOBG.svg"
            alt=""
            width="36"
            height="36"
          />
          <p className="editorial-label">SOUZALABZ / 2026</p>
        </motion.div>

        <Hero progress={scrollYProgress} reducedMotion={reducedMotion} />
        <MainMessage
          progress={scrollYProgress}
          reducedMotion={reducedMotion}
        />
      </div>
    </section>
  );
}

export default DepthTransition;
