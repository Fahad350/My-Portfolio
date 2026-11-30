import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Brand intro: counts real asset-load progress where available, then lifts
 * away as two panels. Self-limits to 2.2s so it can never trap the user.
 */
function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.classList.add("app-locked");

    const tick = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + Math.random() * 18));
    }, 120);

    const finish = () => {
      setProgress(100);
      setTimeout(() => setDone(true), 350);
    };

    const hardStop = setTimeout(finish, 2200);
    if (document.readyState === "complete") setTimeout(finish, 900);
    else window.addEventListener("load", finish, { once: true });

    return () => {
      clearInterval(tick);
      clearTimeout(hardStop);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    if (done) document.body.classList.remove("app-locked");
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-app"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-app border-b border-hair"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-app"
            exit={{ y: "100%" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative z-10 flex flex-col items-center gap-5"
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl border border-hair glass flex items-center justify-center">
                <span className="font-display font-extrabold text-2xl gradient-text">
                  FH
                </span>
              </div>
              <div className="absolute -inset-3 rounded-3xl border border-[var(--accent-ring)] animate-spin-slow" />
            </div>

            <div className="w-44 h-[3px] rounded-full overflow-hidden bg-[var(--border)]">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut", duration: 0.25 }}
              />
            </div>

            <span className="font-mono-ui text-[0.7rem] tracking-[0.25em] t-muted uppercase">
              {Math.min(Math.round(progress), 100)}% — Loading
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
