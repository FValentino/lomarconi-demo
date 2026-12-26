"use client";

import Link from "next/link";
import { ProcessScene } from "./ProcessScene";
import type { AnimatedStep } from "./types";
import { useProcessTimeline } from "./useProcessTimeline";

export function ProcessAnimation({ steps }: { steps: readonly AnimatedStep[] }) {
  const { sceneRef, stageRef, step, finished, playing, toggle, goTo } = useProcessTimeline();
  const current = steps[step];
  const night = step === steps.length - 1;
  const label = finished ? "Ver de nuevo" : playing ? "Pausar" : "Reproducir";
  const symbol = finished ? "↻" : playing ? "❚❚" : "▶";

  return (
    <div
      ref={stageRef}
      className={`flex h-[30svh] min-h-44 flex-col overflow-hidden transition-colors duration-700 ${night ? "bg-[color-mix(in_srgb,var(--primary)_35%,#000)] text-white" : "text-ink"}`}
    >
      <div className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 grid-cols-[minmax(0,9fr)_minmax(0,11fr)] items-center gap-3 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">
        <div className="h-full min-h-0 overflow-hidden pt-2">
          <ProcessScene sceneRef={sceneRef} />
        </div>
        <div>
          <h2 id="process-heading" className="text-[10px] font-medium uppercase tracking-[0.18em] opacity-70 sm:text-xs">
            Cómo trabajo, paso a paso
          </h2>
          <div key={current.id} className="motion-safe:animate-[process-slide_0.5s_ease-out]">
            <p className="mt-1 font-display text-2xl leading-none tracking-[-0.02em] sm:text-4xl">
              <span className="mr-2 italic opacity-60">{step + 1}.</span>
              {current.title}
            </p>
            <p className="mt-1 text-xs opacity-80 sm:text-sm">{current.detail}</p>
          </div>
          <Link href="/como-trabajamos" className="mt-2 inline-flex min-h-7 items-center gap-2 text-[11px] font-medium underline underline-offset-4">
            Ver el proceso completo
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 sm:px-6 lg:px-10">
        <button type="button" onClick={toggle} aria-label={label} className="flex size-8 shrink-0 items-center justify-center text-[10px]">
          {symbol}
        </button>
        <ol className="grid flex-1 grid-cols-4 gap-1.5">
          {steps.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === step ? "step" : undefined}
                className="block w-full py-3"
              >
                <span className={`block h-0.5 bg-current ${index <= step ? "" : "opacity-20"}`} />
                <span className="sr-only">{`${index + 1}. ${item.title}: ${item.detail}`}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
