"use client";

import {
  useReducedMotion,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utilities/cn";

type ParallaxLayerProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  style?: CSSProperties;
  /** When true, tracks pointer against the viewport instead of the local box. */
  global?: boolean;
};

function isCoarsePointer() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(pointer: coarse)").matches;
}

export function ParallaxLayer({
  children,
  className,
  strength = 12,
  style,
  global = false,
}: ParallaxLayerProps) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (reduceMotion || isCoarsePointer()) return;

    function onMove(event: PointerEvent) {
      if (global) {
        const px = event.clientX / window.innerWidth - 0.5;
        const py = event.clientY / window.innerHeight - 0.5;
        x.set(px * strength);
        y.set(py * strength);
        return;
      }

      const node = rootRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      x.set(px * strength);
      y.set(py * strength);
    }

    function onLeave() {
      x.set(0);
      y.set(0);
    }

    if (global) {
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
    }

    const node = rootRef.current;
    if (!node) return;
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [global, reduceMotion, strength, x, y]);

  if (reduceMotion) {
    return (
      <div ref={rootRef} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={rootRef}
      className={cn("will-change-transform", className)}
      style={{ ...style, x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}
