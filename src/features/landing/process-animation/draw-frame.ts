function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function ease(value: number): number {
  return value * value * (3 - 2 * value);
}

function mix(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

// The illustration has six internal beats; the four public steps map onto them.
const BEATS = [0, 1, 3, 5, 6];

export function drawFrame(svg: SVGSVGElement, progress: number): void {
  const step = Math.min(3, Math.floor(progress));
  const s = mix(BEATS[step], BEATS[step + 1], clamp(progress - step));
  const all = (name: string) => Array.from(svg.querySelectorAll<SVGElement>(`[data-part="${name}"]`));
  const set = (name: string, opacity: number) => all(name).forEach((node) => { node.style.opacity = String(opacity); });

  const leaving = ease(clamp((s - 0.75) * 4));
  const entering = ease(clamp((s - 0.8) * 4));
  const night = ease(clamp((s - 4.75) * 2.6));

  svg.setAttribute("viewBox", `10 ${mix(212, 50, entering)} 380 ${mix(418, 590, entering)}`);
  set("meet", 1 - clamp((s - 0.75) * 5));
  all("meet")[0].setAttribute("transform", `translate(${-440 * leaving} 0)`);
  set("question", clamp(0.6 + s * 4));
  set("answer", clamp((s - 0.25) * 5));
  set("form", clamp((s - 0.85) * 4) * (1 - 0.55 * clamp(s - 1) + 0.55 * clamp((s - 3) * 2)));
  all("form")[0].setAttribute("transform", `translate(${360 * (1 - entering)} 0)`);

  all("line").forEach((line, index) => {
    const drawn = clamp((s - 0.95) * 1.8 - index * 0.09);
    line.style.strokeDashoffset = String(1 - drawn);
    line.style.opacity = drawn ? "1" : "0";
  });
  set("sketch", 1 - clamp((s - 3.6) * 2));

  all("swatch").forEach((swatch, index) => {
    const shown = ease(clamp((s - 2) * 3 - index * 0.35)) * (1 - clamp((s - 3.15) * 4));
    swatch.style.opacity = String(shown);
    swatch.style.translate = `0 ${(1 - shown) * 34}px`;
  });

  const fill = ease(clamp((s - 3) * 1.2));
  const x = mix(-30, 440, fill);
  const bend = 22 * Math.sin(fill * Math.PI);
  all("wave")[0].setAttribute("d", `M-40 -20H${x}C${x + bend} 160 ${x - bend} 240 ${x} 330S${x + bend} 500 ${x} 680H-40Z`);

  set("tape", ease(clamp((s - 4.05) * 3)) * (1 - clamp((s - 4.75) * 5)));
  all("pin").forEach((pin, index) => {
    pin.style.opacity = String(clamp((s - 4.1) * 7 - index * 0.5) * (1 - clamp((s - 4.8) * 5)));
  });
  set("beads", clamp((s - 4.5) * 1.5));
  set("glow", night);
  set("veil", ease(clamp((s - 4.7) * 2.5)));
  set("bouquet", ease(clamp((s - 5.05) * 3)));
  all("spark").forEach((spark, index) => {
    spark.style.opacity = night > index / 14 + 0.2 ? "1" : "0";
  });
}
