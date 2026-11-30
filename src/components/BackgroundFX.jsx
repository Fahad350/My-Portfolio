import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * Layered ambient backdrop: grid, drifting colour blobs, a cursor-tracked
 * glow and film grain. Pure CSS transforms, so it stays cheap to paint.
 */
function BackgroundFX() {
  const glowRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    let frame;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cur = { ...pos };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };

    const render = () => {
      cur.x += (pos.x - cur.x) * 0.045;
      cur.y += (pos.y - cur.y) * 0.045;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cur.x - 300}px, ${
          cur.y - 300
        }px, 0)`;
      }
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-app noise"
    >
      {/* Grid, faded toward the edges */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]" />

      {/* Drifting colour fields */}
      <div className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full blur-[110px] animate-blob bg-[var(--accent)] opacity-[0.18]" />
      <div className="absolute top-1/3 -right-40 w-[34rem] h-[34rem] rounded-full blur-[120px] animate-blob animation-delay-2000 bg-[var(--accent-2)] opacity-[0.16]" />
      <div className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] rounded-full blur-[120px] animate-blob animation-delay-4000 bg-[var(--accent-3)] opacity-[0.12]" />

      {/* Cursor glow */}
      <div
        ref={glowRef}
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.08] bg-[var(--accent)] will-change-transform hidden md:block"
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--bg)_115%)]" />
    </div>
  );
}

export default BackgroundFX;
