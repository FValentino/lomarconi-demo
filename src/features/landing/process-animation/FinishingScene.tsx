const PINS = [[162, 146, -24, -12], [238, 146, 24, -12], [176, 253, -26, -5], [224, 253, 26, -5], [90, 548, -24, -14], [308, 540, 24, -14]];
const SPARKS = [[105, 190], [300, 160], [72, 400], [335, 410], [210, 96], [40, 540], [362, 520], [285, 300], [120, 300], [30, 260], [372, 250]];
const FLOWERS = [[182, 268, 13, "#fffaf2"], [218, 268, 13, "#f6dcd5"], [200, 258, 15, "#fffdf8"], [192, 284, 12, "#f6dcd5"], [212, 285, 12, "#fffaf2"], [200, 274, 13, "#fde6c4"]] as const;

export function FinishingScene() {
  return (
    <>
      <g className="font-display italic" fontSize="18" fill="var(--primary)">
        <g data-part="swatch" transform="translate(36 168) rotate(-9)">
          <rect width="66" height="80" fill="#fffdf8" stroke="#c2ad98" />
          <text y="98">satén</text>
        </g>
        <g data-part="swatch" transform="translate(304 232) rotate(7)">
          <rect width="66" height="80" fill="#ffffff" fillOpacity=".5" stroke="#c2ad98" />
          <text y="98">tul</text>
        </g>
        <g data-part="swatch" transform="translate(44 350) rotate(-4)">
          <rect width="66" height="80" fill="#fffaf2" />
          <path d="M0 0L66 80M22 0L66 53M44 0L66 27M0 27L44 80M0 53L22 80M66 0L0 80M44 0L0 53M22 0L0 27M66 27L22 80M66 53L44 80" stroke="#cbb59f" />
          <text y="98">encaje</text>
        </g>
      </g>
      <g data-part="bouquet">
        <path d="M180 270Q152 262 144 240Q170 242 188 262ZM220 270Q248 262 258 242Q230 244 212 262ZM196 290Q180 316 160 322Q170 298 190 282ZM206 290Q220 318 240 320Q232 298 214 282Z" fill="#7d8f6c" />
        {FLOWERS.map(([x, y, radius, color]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill={color} stroke="#d9c3b0" />
        ))}
        <path d="M196 294L194 326M204 294L208 324" stroke="var(--primary)" strokeWidth="3" fill="none" />
      </g>
      <g data-part="tape">
        <path d="M80 236C130 232 168 262 200 264S262 240 322 256" fill="none" stroke="#f2cf6b" strokeWidth="11" />
        <path d="M80 236C130 232 168 262 200 264S262 240 322 256" fill="none" stroke="#5a4210" strokeWidth="5" strokeDasharray="1 6" />
      </g>
      <g stroke="#4a4448" strokeWidth="1.3">
        {PINS.map(([x, y, dx, dy]) => (
          <g key={`${x}-${y}`} data-part="pin">
            <path d={`M${x} ${y}l${dx} ${dy}`} />
            <circle cx={x + dx} cy={y + dy} r="3.5" fill="#fff" />
          </g>
        ))}
      </g>
      <g fill="#ffe9c9">
        {SPARKS.map(([x, y]) => (
          <path key={`${x}-${y}`} data-part="spark" d={`M${x} ${y - 10}Q${x} ${y} ${x + 10} ${y}Q${x} ${y} ${x} ${y + 10}Q${x} ${y} ${x - 10} ${y}Q${x} ${y} ${x} ${y - 10}Z`} />
        ))}
      </g>
    </>
  );
}
