"use client";

import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import {
  blendStarfieldPalette,
  resolveDocumentTheme,
  rgba,
  type StarfieldPalette,
  type ThemeMode,
} from "@/lib/hero/starfield-theme";
import { cn } from "@/lib/utilities/cn";

type Props = {
  className?: string;
};

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  base: number;
  twinkle: number;
  phase: number;
  vx: number;
  vy: number;
};

type Pt = { s: Star; px: number; py: number; i: number };

const THEME_BLEND_MS = 300;

/**
 * Premium homepage star-network — theme-aware, spatially partitioned links.
 */
export function StarField({ className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const setThemeTargetRef = useRef<(mode: ThemeMode) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let raf = 0;
    const t0 = performance.now();
    const pointer = { x: 0.58, y: 0.4, tx: 0.58, ty: 0.4 };
    let visible = true;

    let themeBlend = resolveDocumentTheme() === "light" ? 1 : 0;
    let themeTarget = themeBlend;
    let themeBlendStart = 0;
    let themeBlendFrom = themeBlend;
    let themeBlending = false;

    const seedStars = () => {
      const density = width < 640 ? 0.52 : width < 1024 ? 0.78 : 1;
      const count = Math.round(168 * density * Math.min(width / 1200, 1.4));
      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        // Multi-direction drift — faster than before so light mode feels alive
        const speed = 0.00007 + z * 0.000055;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random(),
          y: Math.random(),
          z,
          r: z > 0.8 ? 1.45 + Math.random() * 1.2 : 0.7 + Math.random() * 1.05,
          // Visible range on light canvas (~0.28–0.5 before multipliers)
          base: 0.3 + z * 0.26,
          twinkle: 0.12 + Math.random() * 0.32,
          phase: Math.random() * Math.PI * 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.85,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const tickThemeBlend = (now: number) => {
      if (!themeBlending) return;
      const u = Math.min(1, (now - themeBlendStart) / THEME_BLEND_MS);
      const e = 1 - (1 - u) ** 3;
      themeBlend = themeBlendFrom + (themeTarget - themeBlendFrom) * e;
      if (u >= 1) {
        themeBlend = themeTarget;
        themeBlending = false;
      }
    };

    const drawBackdrop = (p: StarfieldPalette) => {
      const g = ctx.createLinearGradient(0, 0, width * 0.1, height);
      g.addColorStop(0, p.bg0);
      g.addColorStop(0.5, p.bg1);
      g.addColorStop(1, p.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.72;
      const cy = height * 0.34;
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.min(width, height) * 0.42,
      );
      glow.addColorStop(0, p.ambientGlow);
      glow.addColorStop(0.5, p.ambientGlowMid);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    };

    const positions = (time: number): Pt[] =>
      stars.map((s, i) => {
        // Layered depth: farther stars drift slower
        const depthMul = 0.45 + s.z * 0.9;
        let x =
          s.x +
          s.vx * time * 60 * depthMul +
          Math.sin(time * 0.09 + s.phase) * 0.006;
        let y =
          s.y +
          s.vy * time * 60 * depthMul +
          Math.cos(time * 0.08 + s.phase * 1.1) * 0.005;
        x = ((x % 1) + 1) % 1;
        y = ((y % 1) + 1) % 1;
        return { s, px: x * width, py: y * height, i };
      });

    /** Uniform grid for O(n·k) neighbor links */
    const drawConnections = (pts: Pt[], p: StarfieldPalette) => {
      const maxDist = Math.min(width, height) * (width < 768 ? 0.1 : 0.125);
      const maxDist2 = maxDist * maxDist;
      const maxLinks = width < 768 ? 2 : 3;
      const cell = maxDist;
      const cols = Math.max(1, Math.ceil(width / cell));
      const rows = Math.max(1, Math.ceil(height / cell));
      const grid: number[][] = Array.from({ length: cols * rows }, () => []);

      for (let i = 0; i < pts.length; i++) {
        const c = Math.min(cols - 1, Math.floor(pts[i].px / cell));
        const r = Math.min(rows - 1, Math.floor(pts[i].py / cell));
        grid[r * cols + c].push(i);
      }

      let drawn = 0;
      const budget = Math.round(pts.length * 1.15);
      const linkCount = new Int8Array(pts.length);

      for (let i = 0; i < pts.length; i++) {
        if (drawn >= budget) break;
        if (linkCount[i] >= maxLinks) continue;
        const a = pts[i];
        const c0 = Math.min(cols - 1, Math.floor(a.px / cell));
        const r0 = Math.min(rows - 1, Math.floor(a.py / cell));

        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const c = c0 + dc;
            const r = r0 + dr;
            if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
            const bucket = grid[r * cols + c];
            for (const j of bucket) {
              if (j <= i) continue;
              if (linkCount[i] >= maxLinks || linkCount[j] >= maxLinks) continue;
              if (drawn >= budget) return;

              const b = pts[j];
              const dx = a.px - b.px;
              const dy = a.py - b.py;
              const d2 = dx * dx + dy * dy;
              if (d2 > maxDist2 || d2 < 9) continue;

              const d = Math.sqrt(d2);
              const near = 1 - d / maxDist;
              const midX = (a.px + b.px) * 0.5;
              const midY = (a.py + b.py) * 0.5;
              const pDist = Math.hypot(
                midX - pointer.x * width,
                midY - pointer.y * height,
              );
              const pBoost = Math.max(
                0,
                1 - pDist / (Math.min(width, height) * 0.42),
              );
              const alpha =
                near * near * p.lineAlpha * (0.6 + (a.s.z + b.s.z) * 0.22) +
                pBoost * near * (p.lineActiveAlpha - p.lineAlpha) * 1.15;
              if (alpha < 0.02) continue;

              ctx.beginPath();
              ctx.strokeStyle = rgba(
                p.lineRgb,
                Math.min(p.lineActiveAlpha, alpha),
              );
              ctx.lineWidth = 0.7 + near * 0.55 + pBoost * 0.25;
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.stroke();
              linkCount[i]++;
              linkCount[j]++;
              drawn++;
            }
          }
        }
      }
    };

    const drawStars = (time: number, pts: Pt[], p: StarfieldPalette) => {
      const proxRadius = Math.min(width, height) * 0.4;
      for (const { s, px, py } of pts) {
        const dist = Math.hypot(px - pointer.x * width, py - pointer.y * height);
        const prox = Math.max(0, 1 - dist / proxRadius);
        const tw =
          Math.sin(time * (0.55 + s.twinkle) + s.phase) * s.twinkle * 0.35;
        const alpha = Math.min(
          0.95,
          Math.max(
            0.06,
            (s.base + tw) * p.starBaseMul + prox * p.starActiveBoost,
          ),
        );

        const rgb: [number, number, number] =
          prox > 0.25
            ? [
                Math.round(
                  p.starRgb[0] + (p.starActiveRgb[0] - p.starRgb[0]) * prox,
                ),
                Math.round(
                  p.starRgb[1] + (p.starActiveRgb[1] - p.starRgb[1]) * prox,
                ),
                Math.round(
                  p.starRgb[2] + (p.starActiveRgb[2] - p.starRgb[2]) * prox,
                ),
              ]
            : p.starRgb;

        if (prox > 0.18 && s.z > 0.4) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, s.r * 11);
          halo.addColorStop(0, rgba(p.haloRgb, p.haloAlpha * prox));
          halo.addColorStop(1, rgba(p.haloRgb, 0));
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, s.r * 11, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.fillStyle = rgba(rgb, alpha);
        ctx.arc(px, py, s.r * (0.9 + prox * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawReadingHush = (p: StarfieldPalette) => {
      const hush = ctx.createLinearGradient(0, 0, width * 0.5, 0);
      hush.addColorStop(0, rgba(p.hushRgb, p.hushAlpha));
      hush.addColorStop(0.45, rgba(p.hushRgb, p.hushAlpha * 0.35));
      hush.addColorStop(1, rgba(p.hushRgb, 0));
      ctx.fillStyle = hush;
      ctx.fillRect(0, 0, width, height);
    };

    const paint = (time: number) => {
      const p = blendStarfieldPalette(themeBlend);
      ctx.clearRect(0, 0, width, height);
      drawBackdrop(p);
      const pts = positions(time);
      ctx.save();
      ctx.globalCompositeOperation = p.lineComposite;
      drawConnections(pts, p);
      ctx.restore();
      drawStars(time, pts, p);
      drawReadingHush(p);
    };

    const setThemeTarget = (mode: ThemeMode) => {
      const next = mode === "light" ? 1 : 0;
      if (Math.abs(next - themeTarget) < 0.001) return;
      themeTarget = next;
      if (reduceMotion) {
        themeBlend = next;
        themeBlending = false;
        paint(0);
        return;
      }
      themeBlendFrom = themeBlend;
      themeBlendStart = performance.now();
      themeBlending = true;
    };
    setThemeTargetRef.current = setThemeTarget;

    const frame = (now: number) => {
      if (!visible) return;
      tickThemeBlend(now);
      const time = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      paint(time);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduceMotion || !visible) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.ty = (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible) start();
      else cancelAnimationFrame(raf);
    };

    resize();
    setThemeTarget(resolveDocumentTheme());
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    const mo = new MutationObserver(() =>
      setThemeTarget(resolveDocumentTheme()),
    );
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (reduceMotion) paint(0);
    else start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      setThemeTargetRef.current = () => {};
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!resolvedTheme) return;
    setThemeTargetRef.current(resolvedTheme === "light" ? "light" : "dark");
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className,
      )}
    />
  );
}
