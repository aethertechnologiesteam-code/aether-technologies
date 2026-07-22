"use client";

import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import {
  blendAtmospherePalette,
  resolveDocumentTheme,
  rgba,
  type AtmospherePalette,
  type ThemeMode,
} from "@/lib/hero/starfield-theme";
import { cn } from "@/lib/utilities/cn";

type Props = {
  className?: string;
};

type Speck = {
  x: number;
  y: number;
  r: number;
  base: number;
  phase: number;
  depth: number;
};

const THEME_BLEND_MS = 280;

/**
 * Nova product atmosphere — restrained, theme-aware computing depth.
 * Distinct from the homepage interactive star-network.
 */
export function NovaAtmosphere({ className }: Props) {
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
    let specks: Speck[] = [];
    let raf = 0;
    const t0 = performance.now();
    let visible = true;

    let themeBlend = resolveDocumentTheme() === "light" ? 1 : 0;
    let themeTarget = themeBlend;
    let themeBlendStart = 0;
    let themeBlendFrom = themeBlend;
    let themeBlending = false;

    const seed = () => {
      const count = Math.round(70 * Math.min(width / 1200, 1.2));
      specks = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: 0.35 + Math.random() * 0.65,
          y: Math.random(),
          r: 0.35 + depth * 0.9,
          base: 0.15 + depth * 0.4,
          phase: Math.random() * Math.PI * 2,
          depth,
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
      seed();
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

    const paint = (time: number, p: AtmospherePalette) => {
      ctx.clearRect(0, 0, width, height);

      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, p.bg0);
      bg.addColorStop(0.55, p.bg1);
      bg.addColorStop(1, p.bg2);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const plate = ctx.createRadialGradient(
        width * 0.68,
        height * 0.45,
        0,
        width * 0.68,
        height * 0.45,
        Math.min(width, height) * 0.5,
      );
      plate.addColorStop(0, p.plate0);
      plate.addColorStop(0.45, p.plate1);
      plate.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = plate;
      ctx.fillRect(0, 0, width, height);

      const edge = ctx.createLinearGradient(0, 0, width * 0.5, 0);
      edge.addColorStop(0, rgba(p.edgeRgb, p.edgeAlpha));
      edge.addColorStop(0.55, rgba(p.edgeRgb, p.edgeAlpha * 0.28));
      edge.addColorStop(1, rgba(p.edgeRgb, 0));
      ctx.fillStyle = edge;
      ctx.fillRect(0, 0, width, height);

      for (const s of specks) {
        const alpha = s.base + Math.sin(time * 0.5 + s.phase) * 0.12;
        if (alpha < 0.04) continue;
        ctx.beginPath();
        ctx.fillStyle = rgba(p.speckRgb, alpha * p.speckMul);
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const setThemeTarget = (mode: ThemeMode) => {
      const next = mode === "light" ? 1 : 0;
      if (Math.abs(next - themeTarget) < 0.001) return;
      themeTarget = next;
      if (reduceMotion) {
        themeBlend = next;
        themeBlending = false;
        paint(0, blendAtmospherePalette(themeBlend));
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
      paint((now - t0) / 1000, blendAtmospherePalette(themeBlend));
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduceMotion || !visible) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible) start();
      else cancelAnimationFrame(raf);
    };

    const syncThemeFromDom = () => {
      setThemeTarget(resolveDocumentTheme());
    };

    resize();
    syncThemeFromDom();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    const mo = new MutationObserver(syncThemeFromDom);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (reduceMotion) {
      paint(0, blendAtmospherePalette(themeBlend));
    } else {
      start();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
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
