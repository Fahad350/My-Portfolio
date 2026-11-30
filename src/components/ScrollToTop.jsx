import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

/**
 * Top reading-progress bar plus a back-to-top button that draws the same
 * progress as a ring around itself.
 */
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setVisible(v > 0.12);
      setPercent(Math.round(v * 100));
    });
    return unsub;
  }, [scrollYProgress]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[120]
                   bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent-3)]"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 24 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-5 md:right-7 z-[120] w-12 h-12 rounded-full glass
                       flex items-center justify-center t-accent cursor-pointer group"
            aria-label={`Scroll back to top — ${percent}% read`}
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * (1 - percent / 100)}
                style={{ transition: "stroke-dashoffset .2s linear" }}
              />
            </svg>
            <FiArrowUp
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export default ScrollToTop;
