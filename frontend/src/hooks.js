import { useEffect, useState } from "react";
import { animate } from "motion/react";

/** Counts from 0 up to `target` and returns the formatted string. */
export function useCountUp(target, { duration = 1.4, decimals = 1 } = {}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const controls = animate(0, target ?? 0, { duration, ease: "easeOut", onUpdate: setV });
    return () => controls.stop();
  }, [target, duration]);
  return v.toFixed(decimals);
}
