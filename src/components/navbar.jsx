import React, { useEffect, useMemo, useState } from "react";
import { FiMenu, FiX, FiGithub } from "react-icons/fi";
import { Link } from "react-scroll";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import CommandPalette from "./CommandPalette";
import { useActiveSection } from "../hooks/useActiveSection";

const MENU = ["Home", "About", "Portfolio", "Experience", "Contact"];

function Navbar() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const ids = useMemo(() => MENU, []);
  const active = useActiveSection(ids);

  // Hide on scroll down, reveal on scroll up — keeps the viewport clear
  // while reading without ever stranding the user without navigation.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > previous && y > 260 && !menu);
  });

  useEffect(() => {
    document.body.classList.toggle("app-locked", menu);
    return () => document.body.classList.remove("app-locked");
  }, [menu]);

  return (
    <>
      <a
        href="#about"
        className="sr-only-focusable fixed top-2 left-2 z-[130] btn-ghost text-sm"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -110, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-[110]"
      >
        <nav
          className={`w-full px-5 sm:px-8 md:px-16 lg:px-20 transition-all duration-500 ${
            scrolled
              ? "h-16 border-b border-hair backdrop-blur-xl bg-[var(--nav)] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.45)]"
              : "h-20 bg-transparent"
          }`}
          aria-label="Main navigation"
        >
          <div className="flex justify-between items-center h-full gap-4">
            {/* Brand */}
            <Link
              to="Home"
              smooth
              duration={600}
              offset={-80}
              className="flex items-center gap-3 cursor-pointer group shrink-0"
            >
              <div className="relative h-10 w-10 rounded-xl overflow-hidden ring-1 ring-[var(--accent-ring)] group-hover:ring-[var(--accent)] transition-all duration-300">
                <img
                  src="/nav1.jpeg"
                  className="h-full w-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  alt=""
                  width="40"
                  height="40"
                />
              </div>
              <div className="leading-tight">
                <h1 className="font-display font-bold text-base md:text-lg gradient-text">
                  Fahad Hashmi
                </h1>
                <p className="text-[0.68rem] md:text-xs t-muted font-mono-ui tracking-wide">
                  Web Developer
                </p>
              </div>
            </Link>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-1.5">
              {MENU.map((text, i) => {
                const isActive = active === text;
                return (
                  <motion.li
                    key={text}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                    className="relative"
                  >
                    <Link
                      to={text}
                      smooth
                      duration={600}
                      offset={-80}
                      className={`relative z-10 block px-3.5 py-1.5 text-sm font-medium rounded-full cursor-pointer transition-colors duration-300 ${
                        isActive ? "text-white" : "t-body hover:t-accent"
                      }`}
                    >
                      {text}
                    </Link>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      />
                    )}
                  </motion.li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <CommandPalette />
              <a
                href="https://github.com/Fahad350"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hidden sm:flex w-9 h-9 rounded-full glass items-center justify-center t-body hover:t-accent transition-colors"
              >
                <FiGithub size={15} />
              </a>
              <ThemeToggle />

              <button
                className="md:hidden w-9 h-9 rounded-full glass flex items-center justify-center t-accent cursor-pointer"
                onClick={() => setMenu((m) => !m)}
                aria-label={menu ? "Close menu" : "Open menu"}
                aria-expanded={menu}
              >
                {menu ? <FiX size={18} /> : <FiMenu size={18} />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[115]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.aside
              className="md:hidden fixed top-0 right-0 h-screen w-[78vw] max-w-xs z-[120]
                         glass flex flex-col px-7 pt-24 pb-10 gap-2"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              <p className="font-mono-ui text-[0.65rem] uppercase tracking-[0.25em] t-muted mb-4">
                Navigation
              </p>
              {MENU.map((text, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07 }}
                >
                  <Link
                    to={text}
                    smooth
                    duration={600}
                    offset={-80}
                    onClick={() => setMenu(false)}
                    className={`flex items-center justify-between py-3 border-b border-hair font-display font-semibold text-lg cursor-pointer transition-colors ${
                      active === text ? "t-accent" : "t-head hover:t-accent"
                    }`}
                  >
                    {text}
                    <span className="font-mono-ui text-xs t-muted">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <div className="mt-auto flex items-center gap-3">
                <a
                  href="https://github.com/Fahad350"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost !py-2 !px-3 text-sm"
                >
                  <FiGithub size={14} /> GitHub
                </a>
                <ThemeToggle />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
