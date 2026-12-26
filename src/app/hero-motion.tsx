"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const strands = 30;
const samples = 100;

function drawRibbon(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  context.clearRect(0, 0, width, height);
  const span = Math.min(width * 0.92, height * 2.3);
  const depth = Math.min(height * 0.23, span * 0.16);
  const gradient = context.createLinearGradient((width - span) / 2, 0, (width + span) / 2, height);
  gradient.addColorStop(0, "#6989b5");
  gradient.addColorStop(0.44, "#172554");
  gradient.addColorStop(0.72, "#254aa1");
  gradient.addColorStop(1, "#5478ad");
  context.strokeStyle = gradient;
  context.lineWidth = 1;

  function project(u: number, v: number) {
    const sweep = u * 5.4 + time * 0.84 + pointerX * 0.8;
    const taper = 0.52 + 0.48 * Math.sin(Math.PI * u);
    const twist = u * Math.PI * 2 + time * 0.7;
    const x = width * 0.5 + span * (u - 0.5) + v * depth * 0.38 * Math.sin(twist) * taper;
    const y =
      height * 0.61 +
      depth * (0.75 * Math.sin(sweep) + 0.27 * Math.cos(u * 11 - time * 0.44)) +
      v * depth * (0.25 + 0.8 * Math.cos(twist)) * taper +
      pointerY * depth * 0.45 * Math.sin(Math.PI * u);
    return [x, y] as const;
  }

  for (let line = 0; line < strands; line++) {
    const v = (line / (strands - 1)) * 2 - 1;
    context.globalAlpha = line % 5 === 0 ? 0.75 : 0.32;
    context.beginPath();
    for (let step = 0; step <= samples; step++) {
      const [x, y] = project(step / samples, v);
      if (step === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
  }

  context.fillStyle = "#254aa1";
  for (let dot = 0; dot < 24; dot++) {
    const u = (dot / 24 + time * (0.04 + (dot % 3) * 0.008)) % 1;
    const v = ((dot * 7) % 17) / 8 - 1;
    const [x, y] = project(u, v);
    context.globalAlpha = 0.9 * Math.sin(Math.PI * u);
    context.beginPath();
    context.arc(x, y, dot % 4 === 0 ? 2.4 : 1.4, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}

export function HeroMotion({ lang, children }: { lang: "ja" | "en"; children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const elapsed = useRef(0.8);
  const [playingOverride, setPlayingOverride] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const playing = playingOverride ?? !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let lastTime = 0;
    let visible = false;
    let x = 0;
    let y = 0;

    const paint = () => drawRibbon(context, width, height, elapsed.current, x, y);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      paint();
    };
    const tick = (now: number) => {
      if (lastTime) elapsed.current += Math.min(50, now - lastTime) / 1000;
      lastTime = now;
      x += (pointer.current.x - x) * 0.08;
      y += (pointer.current.y - y) * 0.08;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && playing && !document.hidden) frame = requestAnimationFrame(tick);
    };

    resize();
    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [playing]);

  const toggleLabel = lang === "ja"
    ? playing ? "アニメーションを停止" : "アニメーションを再生"
    : playing ? "Pause animation" : "Play animation";

  return (
    <div
      className="hero-motion relative isolate overflow-hidden bg-white"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-45" />
      {children}
      <button
        type="button"
        aria-label={toggleLabel}
        title={toggleLabel}
        onClick={() => setPlayingOverride(!playing)}
        className="absolute right-4 bottom-3 grid h-11 w-11 place-items-center bg-white/80 text-sm text-blue-950 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-950"
      >
        <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
      </button>
    </div>
  );
}
