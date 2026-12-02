"use client";

import { useEffect, useRef } from "react";

/**
 * "Circuit": the moving background behind the hero headline.
 *
 * Right-angled traces cross the hero like a circuit board, with small square pads at the
 * corners and signals running along them. It stands for the connections between the steps
 * of an automation.
 *
 * - Decoration only: hidden from assistive tech and never blocks clicks.
 * - Fades out directly behind the headline so the letters always sit on a quiet area.
 * - Stops drawing when scrolled out of view or when the tab is in the background.
 * - Shows one still frame for visitors who prefer reduced motion.
 */

// Tuning. STRENGTH scales every opacity: 0.55 is subtle, 1 is medium, 1.7 is bold.
const STRENGTH = 1;
const INK = "11,11,16";
const BLUE = "74,92,255";

type Point = [number, number];
type Trace = { pts: Point[]; len: number[]; total: number; speed: number; off: number };

/** Small seeded random generator, so the layout is the same on every visit. */
function seeded(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const rgba = (c: string, a: number) => `rgba(${c},${Math.max(0, Math.min(1, a * STRENGTH))})`;

/** Lays out the traces for a canvas of the given size. */
function buildTraces(w: number, h: number, unit: number): Trace[] {
  const r = seeded(13);
  return Array.from({ length: w < 520 ? 6 : 9 }, () => {
    let x = -20;
    let y = h * (0.08 + 0.84 * r());
    const pts: Point[] = [[x, y]];
    while (x < w + 20) {
      // A horizontal run, then a vertical jog.
      x += w * (0.1 + r() * 0.2);
      pts.push([x, y]);
      if (x < w + 20) {
        y = Math.max(h * 0.06, Math.min(h * 0.94, y + (r() < 0.5 ? -1 : 1) * h * (0.07 + r() * 0.12)));
        pts.push([x, y]);
      }
    }
    const len = [0];
    for (let k = 1; k < pts.length; k++) {
      len.push(len[k - 1] + Math.abs(pts[k][0] - pts[k - 1][0]) + Math.abs(pts[k][1] - pts[k - 1][1]));
    }
    return { pts, len, total: len[len.length - 1], speed: (70 + r() * 60) * unit, off: r() * 2000 };
  });
}

/** The point a given distance along a trace. */
function pointAt(tr: Trace, d: number): Point {
  let k = 1;
  while (k < tr.len.length - 1 && tr.len[k] < d) k++;
  const a = tr.pts[k - 1];
  const b = tr.pts[k];
  const seg = tr.len[k] - tr.len[k - 1] || 1;
  const f = Math.max(0, Math.min(1, (d - tr.len[k - 1]) / seg));
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let unit = 1;
    let traces: Trace[] = [];
    let clock = still ? 3 : 0;
    let last = 0;
    let frame = 0;
    let onScreen = true;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      for (const tr of traces) {
        // The trace itself.
        ctx.strokeStyle = rgba(INK, 0.1);
        ctx.lineWidth = 1;
        ctx.beginPath();
        tr.pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.stroke();

        // The signal: a short bright trail.
        const head = (clock * tr.speed + tr.off) % tr.total;
        for (let k = 0; k < 14; k++) {
          const d0 = head - k * 5 * unit;
          const d1 = d0 - 5 * unit;
          if (d1 < 0) break;
          ctx.strokeStyle = rgba(BLUE, 0.8 * (1 - k / 14));
          ctx.lineWidth = 2 * unit;
          ctx.beginPath();
          ctx.moveTo(...pointAt(tr, d0));
          ctx.lineTo(...pointAt(tr, d1));
          ctx.stroke();
        }

        // Pads at the corners light up as the signal passes.
        tr.pts.forEach((p, k) => {
          if (!k || k === tr.pts.length - 1) return;
          const near = Math.max(0, 1 - Math.abs(head - tr.len[k]) / (40 * unit));
          const s = 3 * unit;
          ctx.fillStyle = "#fff";
          ctx.fillRect(p[0] - s, p[1] - s, s * 2, s * 2);
          if (near > 0) {
            ctx.fillStyle = rgba(BLUE, 0.7 * near);
            ctx.fillRect(p[0] - s, p[1] - s, s * 2, s * 2);
          }
          ctx.strokeStyle = near > 0 ? rgba(BLUE, 0.4 + 0.5 * near) : rgba(INK, 0.22);
          ctx.lineWidth = 1.1 * unit;
          ctx.strokeRect(p[0] - s, p[1] - s, s * 2, s * 2);
        });
      }

      // Fade the drawing out behind the headline.
      const cx = w / 2;
      const cy = h * 0.43;
      const fade = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w * 0.46, 620));
      fade.addColorStop(0, "rgba(0,0,0,0.9)");
      fade.addColorStop(0.55, "rgba(0,0,0,0.6)");
      fade.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.62);
      ctx.translate(-cx, -cy);
      ctx.fillRect(0, -h, w, h * 3);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      unit = Math.max(0.6, Math.min(1.2, w / 1000));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = buildTraces(w, h, unit);
      draw();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (still || frame || !onScreen || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const sizeWatcher = new ResizeObserver(resize);
    sizeWatcher.observe(canvas);
    const viewWatcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    viewWatcher.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      stop();
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[620px] [mask-image:linear-gradient(#000_72%,transparent)] sm:h-[780px]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
