// Decorative, non-interactive hero layer: a granny square with a pair of crossed
// crochet hooks, drawn tone-on-tone and tucked behind the content as a watermark.
export function HeroDecor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="absolute -right-20 top-1/3 h-[24rem] w-[24rem] -translate-y-1/2 opacity-[0.3]"
        viewBox="0 0 280 120"
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* solo hebra + aguja (sin cuadro) — opción 6 */}
        <g stroke="#b69578" transform="translate(140 60)">
          <g transform="rotate(24)">
            <line x1="-120" y1="0" x2="70" y2="0" />
            <path d="M70 0 C86 0 86 -16 68 -12" />
            <circle cx="-120" cy="0" r="4" />
          </g>
        </g>
      </svg>
    </div>
  );
}
