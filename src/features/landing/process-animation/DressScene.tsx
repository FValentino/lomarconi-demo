import { SKETCH_PATHS } from "./sketch-paths";

export function DressScene() {
  return (
    <>
      <g data-part="form">
        <path d="M200 300V590M200 578L152 626M200 578L248 626M200 578V628" fill="none" stroke="#8b6446" strokeWidth="6" strokeLinecap="round" />
        <path d="M190 78H210L212 104C232 112 250 118 256 134C262 152 244 170 238 188C232 212 226 232 228 252C232 280 252 300 250 330Q200 344 150 330C148 300 168 280 172 252C174 232 168 212 162 188C156 170 138 152 144 134C150 118 168 112 188 104Z" fill="url(#process-linen)" />
        <ellipse cx="200" cy="78" rx="13" ry="4" fill="#8b6446" />
        <path d="M195 76Q194 62 200 60Q206 62 205 76Z" fill="#8b6446" />
      </g>
      <g clipPath="url(#process-fabric)">
        <image href="/process/dress.webp" width="400" height="660" />
        <image data-part="beads" href="/process/beads.webp" width="400" height="660" />
      </g>
      <g data-part="sketch" fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round">
        {SKETCH_PATHS.map((path) => (
          <path key={path} data-part="line" pathLength={1} strokeDasharray={1} d={path} />
        ))}
      </g>
    </>
  );
}
