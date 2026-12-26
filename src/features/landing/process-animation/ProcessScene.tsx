import type { RefObject } from "react";
import { DressScene } from "./DressScene";
import { FinishingScene } from "./FinishingScene";
import { MeetingScene } from "./MeetingScene";

export function ProcessScene({ sceneRef }: { sceneRef: RefObject<SVGSVGElement | null> }) {
  return (
    <svg ref={sceneRef} viewBox="10 212 380 418" role="img" aria-label="Animación: de la primera reunión al vestido de novia terminado" className="block size-full">
      <defs>
        <clipPath id="process-fabric">
          <path data-part="wave" d="M0 0Z" />
        </clipPath>
        <linearGradient id="process-linen" x1="0" x2="1">
          <stop offset="0" stopColor="#cdb298" />
          <stop offset=".45" stopColor="#f3e3d0" />
          <stop offset="1" stopColor="#c4a78c" />
        </linearGradient>
        <radialGradient id="process-glow">
          <stop offset="0" stopColor="#ffd9a8" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse data-part="glow" cx="200" cy="330" rx="230" ry="310" fill="url(#process-glow)" />
      <ellipse cx="200" cy="628" rx="140" ry="13" fill="#2a0a14" opacity=".13" />
      <g data-part="veil" fill="#fff" stroke="#fff">
        <path d="M200 68C150 90 130 220 100 360C80 450 55 520 30 590Q120 560 200 580Q290 560 375 596C330 500 320 430 300 340C272 220 250 90 200 68Z" fillOpacity=".15" strokeOpacity=".7" />
      </g>
      <DressScene />
      <MeetingScene />
      <FinishingScene />
    </svg>
  );
}
