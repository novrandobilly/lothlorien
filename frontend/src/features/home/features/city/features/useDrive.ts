import { useEffect, useRef, useState } from "react";
import { carPose, driveDuration, easeInOutQuad } from "../constants";

/**
 * Drives the car along the road. Each frame writes to the DOM directly,
 * so the bubbles do not re-render sixty times a second.
 */
export function useDrive(startIndex: number) {
  const layerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const position = useRef(startIndex);
  const frame = useRef(0);
  const [duration, setDuration] = useState(0);
  const [initialPose] = useState(() => carPose(startIndex, 1));

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const driveTo = (target: number) => {
    cancelAnimationFrame(frame.current);
    // A new choice mid-drive continues from where the car is now.
    const from = position.current;
    const direction = target >= from ? 1 : -1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduced ? 0 : driveDuration(from, target);
    setDuration(total);

    const place = (next: number) => {
      position.current = next;
      const pose = carPose(next, direction);
      if (layerRef.current) layerRef.current.style.transform = pose.layer;
      if (carRef.current) carRef.current.style.transform = pose.car;
    };

    if (total === 0) {
      place(target);
      return;
    }

    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / total));
      place(from + (target - from) * easeInOutQuad(progress));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  return { layerRef, carRef, initialPose, duration, driveTo };
}

export type Drive = Omit<ReturnType<typeof useDrive>, "driveTo">;
