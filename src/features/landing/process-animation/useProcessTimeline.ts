"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { drawFrame } from "./draw-frame";

const SECONDS_PER_STEP = 4.5;
const LAST_STEP = 3;
const TOTAL = (LAST_STEP + 1) * SECONDS_PER_STEP;

export function useProcessTimeline() {
  const sceneRef = useRef<SVGSVGElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const time = useRef(0);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  const paint = useCallback(() => {
    if (!sceneRef.current) return;
    drawFrame(sceneRef.current, time.current / SECONDS_PER_STEP);
    setStep(Math.min(LAST_STEP, Math.floor(time.current / SECONDS_PER_STEP)));
    setFinished(time.current >= TOTAL);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      time.current = SECONDS_PER_STEP * 0.6;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
    }
    paint();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.75 });
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", paint);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", paint);
    };
  }, [paint]);

  useEffect(() => {
    if (!playing || !visible || finished) return;
    let frame = 0;
    let previous: number | null = null;
    function tick(now: number) {
      const delta = previous === null ? 0 : Math.min(0.1, (now - previous) / 1000);
      previous = now;
      time.current = Math.min(TOTAL, time.current + delta);
      paint();
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, finished, paint]);

  function toggle() {
    if (!finished) return setPlaying((current) => !current);
    time.current = 0;
    setPlaying(true);
    paint();
  }

  function goTo(target: number) {
    // Paused jumps land late in the step so the scene is already composed.
    time.current = SECONDS_PER_STEP * (target + (playing ? 0.02 : 0.6));
    paint();
  }

  return { sceneRef, stageRef, step, finished, playing, toggle, goTo };
}
