"use client";

import { memo, useEffect, useRef } from "react";
import type { Phase } from "@/lib/time";
import type { Sky } from "@/lib/weather";

type Shape = "hills" | "peaks" | "dunes";
type Place = { shape: Shape; ridges: [baseline: number, height: number][]; colours: Record<Phase, string[]> };

export const places = {
  Margalla: {
    shape: "hills",
    ridges: [[640, 250], [715, 215], [790, 185], [880, 150]],
    colours: { day: ["#8fb9c4", "#5f9a94", "#3c7a63", "#22543f"], dusk: ["#b77591", "#81507e", "#533863", "#2c2140"], night: ["#293765", "#1e2a52", "#151d3d", "#0c1128"] },
  },
  Karakoram: {
    shape: "peaks",
    ridges: [[640, 440], [740, 330], [820, 230], [890, 130]],
    colours: { day: ["#b9cfdf", "#8ba7bd", "#5f7c95", "#38536b"], dusk: ["#d59a9c", "#93708f", "#5f4f78", "#332f52"], night: ["#44558a", "#2e3c69", "#1d284c", "#10182f"] },
  },
  Thar: {
    shape: "dunes",
    ridges: [[660, 90], [730, 110], [800, 110], [890, 130]],
    colours: { day: ["#ecd3a1", "#e0b877", "#cd9a56", "#a97538"], dusk: ["#dd8f63", "#bd6a52", "#8a4650", "#54304a"], night: ["#46426a", "#343157", "#252343", "#17162e"] },
  },
} satisfies Record<string, Place>;
export type PlaceName = keyof typeof places;

const light = {
  day: { top: "#4f9bd4", bottom: "#cfe8f3", sun: "#fff6d8", x: 330, y: 190, r: 44 },
  dusk: { top: "#46407f", bottom: "#ffb27a", sun: "#ffe0a3", x: 1090, y: 470, r: 64 },
  night: { top: "#0a1030", bottom: "#33457c", sun: "#eef2ff", x: 1200, y: 170, r: 44 },
};

const { sin, abs } = Math;
// How high the ridge is at x, from 0 to 1. k is the ridge's index, so each one differs.
const profile: Record<Shape, (x: number, k: number) => number> = {
  hills: (x, k) => 0.55 * abs(sin(x * 0.0021 * (1 + k * 0.3) + k * 2.1)) + 0.3 * abs(sin(x * 0.0067 + k * 4.7)) + 0.1 * sin(x * 0.031 + k) + 0.05 * sin(x * 0.083 + k * 3),
  peaks: (x, k) => {
    const saw = (f: number) => abs(((x * f + k * 0.37) % 2) - 1);
    return 0.55 * saw(0.0031 + k * 0.0006) + 0.27 * saw(0.0097) + 0.12 * saw(0.027) + 0.06 * saw(0.071);
  },
  dunes: (x, k) => 0.6 * sin(x * 0.0024 + k * 1.9) + 0.3 * sin(x * 0.0051 + k * 4),
};

function ridge(shape: Shape, k: number, baseline: number, height: number) {
  let d = "M0 900";
  for (let x = 0; x <= 1600; x += shape === "peaks" ? 10 : 16) d += `L${x} ${(baseline - height * profile[shape](x, k)).toFixed(1)}`;
  return `${d}L1600 900z`;
}

const wetSkies: Sky[] = ["cloudy", "fog", "rain", "storm", "snow"];

function Scene({ phase, sky, place }: { phase: Phase; sky: Sky; place: PlaceName }) {
  const { top, bottom, sun, x, y, r } = light[phase];
  const { shape, ridges, colours } = places[place];
  const night = phase === "night";
  const grey = wetSkies.includes(sky);
  const cloudColour = night ? "#3b4670" : phase === "dusk" ? "#d9a3a5" : grey ? "#c3ced8" : "#fff";
  const mist = night ? "#5a6690" : "#e6ebef";
  return (
    <svg id="wall" preserveAspectRatio="xMidYMax slice" viewBox="0 0 1600 900" aria-hidden="true">
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor={top} /><stop offset=".72" stopColor={bottom} /></linearGradient>
      <linearGradient id="snowcap" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="470"><stop offset=".25" stopColor="#fff" stopOpacity={night ? 0.4 : 0.92} /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <linearGradient id="mist" x2="0" y2="1"><stop stopColor={mist} stopOpacity="0" /><stop offset=".55" stopColor={mist} /></linearGradient>
      <rect width="1600" height="900" fill="url(#sky)" />
      {night && !grey && Array.from({ length: 90 }, (_, i) => <circle key={i} cx={(i * 397) % 1600} cy={(i * i * 53) % 430} r={0.6 + (i % 3) * 0.5} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />)}
      {(!grey || sky === "cloudy") && <circle cx={x} cy={y} r={r} fill={sun} />}
      {grey && <rect width="1600" height="900" fill={night ? "#0b1026" : "#74879a"} opacity=".3" />}
      {Array.from({ length: sky === "partly" ? 4 : grey ? 11 : 0 }, (_, i) => (
        <path key={i} fill={cloudColour} opacity={grey ? 0.72 : 0.85} transform={`translate(${((i * 377 + 130) % 1660) - 90} ${60 + ((i * 83) % 210)}) scale(${1 + (i % 3) * 0.45})`} d="M0 60a30 30 0 0 1 8-59 48 48 0 0 1 88-14 40 40 0 0 1 66 22 27 27 0 0 1 2 51z" />
      ))}
      {ridges.map(([base, height], k) => {
        const d = ridge(shape, k, base, height);
        return (
          <g key={k}>
            <path d={d} fill={colours[phase][k]} />
            {shape === "peaks" && k === 0 && <path d={d} fill="url(#snowcap)" />}
            {sky === "fog" && <rect y={base - 150} width="1600" height={1050 - base} fill="url(#mist)" opacity=".42" />}
          </g>
        );
      })}
    </svg>
  );
}

function Falling({ snow }: { snow: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drops = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), v: 0.7 + Math.random() * 0.6 }));
    let raf = 0;
    let last = 0;
    const frame = (t: number) => {
      const dt = Math.min(50, t - last || 16);
      last = t;
      if (canvas.width !== innerWidth || canvas.height !== innerHeight) { canvas.width = innerWidth; canvas.height = innerHeight; }
      g.clearRect(0, 0, canvas.width, canvas.height);
      g.strokeStyle = g.fillStyle = snow ? "rgb(255 255 255 / .85)" : "rgb(225 236 248 / .42)";
      g.lineWidth = 1.3;
      g.beginPath();
      for (const p of drops) {
        p.y += dt * p.v * (snow ? 0.00009 : 0.0011);
        p.x -= dt * p.v * (snow ? 0.00001 : 0.00012);
        if (p.y > 1.05) { p.y = -0.05; p.x = Math.random() * 1.15; }
        const x = p.x * canvas.width, y = p.y * canvas.height;
        if (snow) { g.moveTo(x + 2.4, y); g.arc(x, y, 1.2 + p.v, 0, 7); } else { g.moveTo(x, y); g.lineTo(x + 2.4 * p.v, y - 19 * p.v); }
      }
      if (snow) g.fill(); else g.stroke();
      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [snow]);
  return <canvas id="wx" ref={ref} aria-hidden="true" />;
}

export default memo(function Wallpaper(props: { phase: Phase; sky: Sky; place: PlaceName }) {
  const { sky } = props;
  return (
    <>
      <Scene {...props} />
      {(sky === "rain" || sky === "storm" || sky === "snow") && <Falling snow={sky === "snow"} />}
    </>
  );
});
