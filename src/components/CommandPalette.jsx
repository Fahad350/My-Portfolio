import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scroller } from "react-scroll";
import {
  FiSearch,
  FiArrowRight,
  FiSun,
  FiMoon,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiCornerDownLeft,
} from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const scrollTo = (name) =>
  scroller.scrollTo(name, { smooth: true, duration: 600, offset: -80 });

/**
 * Ctrl/Cmd+K command palette — keyboard-first navigation across sections,
 * links and the theme switch.
 */
function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

  const commands = useMemo(
    () => [
      { id: "home", label: "Go to Home", group: "Navigate", icon: FiArrowRight, run: () => scrollTo("Home") },
      { id: "about", label: "Go to About", group: "Navigate", icon: FiArrowRight, run: () => scrollTo("About") },
      { id: "portfolio", label: "Go to Portfolio", group: "Navigate", icon: FiArrowRight, run: () => scrollTo("Portfolio") },
      { id: "experience", label: "Go to Experience", group: "Navigate", icon: FiArrowRight, run: () => scrollTo("Experience") },
      { id: "contact", label: "Go to Contact", group: "Navigate", icon: FiArrowRight, run: () => scrollTo("Contact") },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Preferences",
        icon: theme === "dark" ? FiSun : FiMoon,
        run: toggleTheme,
      },
      {
        id: "github",
        label: "Open GitHub profile",
        group: "Links",
        icon: FiGithub,
        run: () => window.open("https://github.com/Fahad350", "_blank", "noopener"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn profile",
        group: "Links",
        icon: FiLinkedin,
        run: () =>
          window.open(
            "https://www.linkedin.com/in/%20fahad-hashmi-959248248",
            "_blank",
            "noopener"
          ),
      },
      {
        id: "email",
        label: "Email fahadhashmi350@gmail.com",
        group: "Links",
        icon: FiMail,
        run: () => { window.location.href = "mailto:fahadhashmi350@gmail.com"; },
      },
    ],
    [theme, toggleTheme]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      document.body.classList.add("app-locked");
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      document.body.classList.remove("app-locked");
    }
  }, [open]);

  const execute = (cmd) => {
    setOpen(false);
    setTimeout(() => cmd.run(), 120);
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter" && results[index]) {
      e.preventDefault();
      execute(results[index]);
    }
  };

  return (
    <>
      {/* Trigger for pointer users */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="hidden lg:inline-flex items-center gap-2 chip !py-1.5 !px-3 cursor-pointer"
      >
        <FiSearch size={13} />
        <span className="font-mono-ui text-[0.68rem] tracking-wide">
          Ctrl K
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-start justify-center pt-[12vh] px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="relative w-full max-w-lg card overflow-hidden"
              initial={{ y: -24, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -16, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hair">
                <FiSearch className="t-muted shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder="Search sections, links, settings…"
                  className="w-full bg-transparent outline-none t-head placeholder:text-[var(--t-muted)] text-sm"
                />
                <kbd className="font-mono-ui text-[0.62rem] t-muted border border-hair rounded px-1.5 py-0.5">
                  ESC
                </kbd>
              </div>

              <ul className="max-h-[52vh] overflow-y-auto py-2">
                {results.length === 0 && (
                  <li className="px-4 py-6 text-center text-sm t-muted">
                    No matches for “{query}”
                  </li>
                )}
                {results.map((cmd, i) => {
                  const Icon = cmd.icon;
                  return (
                    <li key={cmd.id}>
                      <button
                        onMouseEnter={() => setIndex(i)}
                        onClick={() => execute(cmd)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          i === index
                            ? "bg-[var(--accent-soft)] t-accent"
                            : "t-body hover:bg-[rgb(var(--surface)/var(--surface-alpha-2))]"
                        }`}
                      >
                        <Icon size={15} className="shrink-0" />
                        <span className="flex-1">{cmd.label}</span>
                        <span className="font-mono-ui text-[0.6rem] uppercase tracking-wider t-muted">
                          {cmd.group}
                        </span>
                        {i === index && <FiCornerDownLeft size={13} />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default CommandPalette;
