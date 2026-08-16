import { motion } from "motion/react";

interface DestinationsProps {
  reducedMotion: boolean;
}

const destinations = [
  {
    name: "TELEGRAM",
    description: "Community / updates / conversation",
    href: "https://t.me/souzalabzchat",
  },
  {
    name: "CULTS3D",
    description: "Models / downloads / open-source work",
    href: "https://cults3d.com/en/users/NikkaSouza",
  },
] as const;

const itemMotion = {
  idle: { x: 0 },
  hover: { x: 5 },
};

const arrowMotion = {
  idle: { x: 0, y: 0 },
  hover: { x: 7, y: -3 },
};

export function Destinations({ reducedMotion }: DestinationsProps) {
  return (
    <motion.section
      id="destinations"
      className="destinations"
      aria-labelledby="destinations-title"
      initial={reducedMotion ? false : { opacity: 0, x: 48 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="destinations__inner">
        <p className="editorial-label">SOUZALABZ / ELSEWHERE</p>
        <h2 id="destinations-title" className="destinations__title">
          <span>UNTIL THEN,</span>
          <span>FIND US HERE.</span>
        </h2>

        <div className="destinations__list">
          {destinations.map((destination) => (
            <motion.a
              className="destination-link"
              href={destination.href}
              key={destination.name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${destination.name}: ${destination.description} (opens in a new tab)`}
              initial="idle"
              whileHover={reducedMotion ? undefined : "hover"}
              whileFocus={reducedMotion ? undefined : "hover"}
            >
              <motion.span
                className="destination-link__name"
                variants={itemMotion}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {destination.name}
              </motion.span>
              <span className="destination-link__description">
                {destination.description}
              </span>
              <motion.span
                className="destination-link__arrow"
                aria-hidden="true"
                variants={arrowMotion}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                ↗
              </motion.span>
            </motion.a>
          ))}
        </div>

        <footer className="destinations__footer">
          <img
            className="destinations__footer-mark"
            src="/tech/SouzaLabzSZLZ-NOBG.svg"
            alt=""
            width="36"
            height="36"
          />
          <p className="editorial-label">SOUZALABZ / 2026</p>
        </footer>
      </div>
    </motion.section>
  );
}

export default Destinations;
