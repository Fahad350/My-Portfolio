import React, { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * Two-part cursor: an instant dot plus a lagging ring that grows over
 * interactive elements. Animated with rAF + transforms only (no re-renders).
 */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(fine && !reduced);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    let scale = 1;
    let targetScale = 1;
    let frame;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${
          e.clientY - 3
        }px, 0)`;
      }
      const el = e.target;
      targetScale =
        el instanceof Element &&
        el.closest("a, button, input, textarea, [data-cursor='grow']")
          ? 2.1
          : 1;
    };

    const render = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;
      scale += (targetScale - scale) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 16}px, ${
          ring.y - 16
        }px, 0) scale(${scale.toFixed(3)})`;
      }
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="cursor-dot w-1.5 h-1.5 bg-white"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="cursor-ring w-8 h-8 border border-white/70"
        style={{ transition: "opacity .3s" }}
      />
    </>
  );
}

export default CustomCursor;
