import { useEffect } from "react";
import { CursorLight } from "./components/CursorLight";
import { DepthTransition } from "./components/DepthTransition";
import { Destinations } from "./components/Destinations";
import { LateralTransition } from "./components/LateralTransition";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

export default function App() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      document.documentElement.classList.toggle(
        "is-page-hidden",
        document.visibilityState === "hidden",
      );
    };

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      document.documentElement.classList.remove("is-page-hidden");
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#destinations">
        Skip to destination links
      </a>
      <main className="site-shell relative isolate">
        <DepthTransition reducedMotion={reducedMotion} />
        <LateralTransition reducedMotion={reducedMotion} />
        <Destinations reducedMotion={reducedMotion} />
      </main>
      <div className="grain-overlay" aria-hidden="true" />
      <CursorLight reducedMotion={reducedMotion} />
    </>
  );
}
