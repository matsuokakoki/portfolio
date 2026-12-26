"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const bands = [
  { color: "#204edc", light: "#93b2ff", offset: 0, speed: 0.91 },
  { color: "#6544d6", light: "#bcb0ff", offset: 1.65, speed: 0.73 },
  { color: "#008cac", light: "#80eff1", offset: 3.3, speed: 1.13 },
];

function drawAurora(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  context.clearRect(0, 0, width, height);
  const reach = width * 1.16;
  const amplitude = Math.min(height * 0.22, width * 0.23);
  const origin = -width * 0.08;

  for (const band of bands) {
    const phase = time * band.speed + band.offset;
    const crest = (u: number) =>
      height * (0.8 - u * 0.24) +
      amplitude * (Math.sin(u * 7.2 + phase + pointerX * 0.75) * 0.66 +
        Math.cos(u * 12.6 - phase * 0.62) * 0.27 + pointerY * 0.3);
    const spread = (u: number) =>
      amplitude * (0.2 + (0.55 + 0.3 * Math.sin(u * 6.3 - phase)) * Math.sin(Math.PI * u));
    const glow = context.createLinearGradient(origin, 0, origin + reach, height);
    glow.addColorStop(0, "transparent");
    glow.addColorStop(0.32, band.light);
    glow.addColorStop(0.76, band.color);
    glow.addColorStop(1, band.light);

    context.fillStyle = glow;
    context.strokeStyle = glow;
    for (let layer = 0; layer < 4; layer++) {
      const edge = 1 - layer * 0.2;
      context.beginPath();
      context.moveTo(origin, crest(0) - spread(0) * edge);
      for (let point = 1; point <= 64; point++) {
        const u = point / 64;
        context.lineTo(origin + reach * u, crest(u) - spread(u) * edge);
      }
      for (let point = 64; point >= 0; point--) {
        const u = point / 64;
        context.lineTo(origin + reach * u, crest(u) + spread(u) * edge);
      }
      context.closePath();
      context.globalAlpha = layer === 0 ? 0.13 : 0.075;
      context.fill();
      if (layer === 0) {
        context.globalAlpha = 0.23;
        context.lineWidth = 1;
        context.stroke();
      }
    }

    for (let dot = 0; dot < 16; dot++) {
      const u = (dot / 16 + time * (0.09 + dot % 4 * 0.012)) % 1;
      const lane = (dot % 7 - 3) / 3;
      const x = origin + reach * u;
      const y = crest(u) + spread(u) * lane;
      context.globalAlpha = Math.sin(Math.PI * u) * 0.85;
      context.fillStyle = dot % 3 === 0 ? "#fff" : band.color;
      context.beginPath();
      context.arc(x, y, dot % 3 === 0 ? 2.8 : 1.7, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.globalAlpha = 1;
}

export function HeroLetters({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word, (letter, position) => (
                <span className="hero-letter" data-hero-letter key={position}>{letter}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

export function HeroMotion({ lang, children }: { lang: "ja" | "en"; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0, active: false });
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
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let lastTime = 0;
    let visible = false;
    let x = 0;
    let y = 0;
    let proximity = 0;

    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-letter]"));
    let centers: { x: number; y: number }[] = [];

    const measureLetters = () => {
      const base = root.getBoundingClientRect();
      centers = letters.map((letter) => {
        // Measure the layout position, excluding each letter’s own transform.
        const previous = letter.style.transform;
        letter.style.transform = "";
        const rect = letter.getBoundingClientRect();
        letter.style.transform = previous;
        return { x: rect.left - base.left + rect.width / 2, y: rect.top - base.top + rect.height / 2 };
      });
    };
    const paint = () => drawAurora(context, width, height, elapsed.current, x, y);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      letters.forEach((letter) => letter.style.removeProperty("transform"));
      measureLetters();
      paint();
    };
    const tick = (now: number) => {
      if (lastTime) elapsed.current += Math.min(50, now - lastTime) / 1000;
      lastTime = now;
      x += (pointer.current.x - x) * 0.08;
      y += (pointer.current.y - y) * 0.08;
      paint();
      if (!reducedMotion) {
        const px = (x + 1) * width / 2;
        const py = (y + 1) * height / 2;
        const radius = 125;
        const strength = pointer.current.active ? 1 : 0;
        proximity += (strength - proximity) * 0.12;
        letters.forEach((letter, index) => {
          const center = centers[index];
          const dx = center.x - px;
          const dy = center.y - py;
          const influence = Math.max(0, 1 - Math.hypot(dx, dy) / radius) ** 2 * proximity;
          letter.style.transform = influence > 0.005
            ? `translate(${dx * influence * 0.52}px, ${dy * influence * 0.25 - influence * 10}px) scale(${1 + influence * 0.24})`
            : "";
        });
      }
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
    const identity = root.querySelector(".hero-identity");
    if (identity) {
      resizer.observe(identity);
      identity.addEventListener("animationend", measureLetters);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      identity?.removeEventListener("animationend", measureLetters);
      letters.forEach((letter) => letter.style.removeProperty("transform"));
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [playing, reducedMotion, lang]);

  const toggleLabel = lang === "ja"
    ? playing ? "アニメーションを停止" : "アニメーションを再生"
    : playing ? "Pause animation" : "Play animation";

  return (
    <div
      ref={rootRef}
      className="hero-motion relative isolate overflow-hidden bg-white"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          active: true,
          x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => { pointer.current = { ...pointer.current, active: false }; }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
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
