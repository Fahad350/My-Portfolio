import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiX, FiFilter, FiMaximize2 } from "react-icons/fi";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

const projects = [
  {
    id: 1,
    logo: "/Hospital-App.png",
    name: "PulseCare",
    title: "Hospital Management System",
    detail: "CRUD application in MERN stack with an admin panel.",
    tags: ["MongoDB", "Express", "React", "Node"],
    link: "https://github.com/Fahad350/HospitalApp",
  },
  {
    id: 2,
    logo: "/BookStore.png",
    name: "BookStore",
    title: "Book Store Application",
    detail: "MERN stack application with authentication and authorization.",
    tags: ["MongoDB", "React", "Node", "JWT"],
    link: "https://github.com/Fahad350/bookstore",
  },
  {
    id: 3,
    logo: "/Gym-App.png",
    name: "Edge Fitness Club",
    title: "Gym Application",
    detail: "MERN stack application with authentication and authorization.",
    tags: ["MongoDB", "React", "Node", "JWT"],
    link: "https://github.com/Fahad350/Gym-Web",
  },
  {
    id: 4,
    logo: "/Resturant.png",
    name: "The Golden Fork",
    title: "Restaurant Application",
    detail: "MERN stack web application with a reservation feature.",
    tags: ["MongoDB", "React", "Node", "Express"],
    link: "https://github.com/Fahad350/Restaurant",
  },
  {
    id: 5,
    logo: "/fyp.png",
    name: "FYP (EEMIS)",
    title: "Elementary Education Management System",
    detail: "CRUD application built with PHP and MySQL.",
    tags: ["PHP", "MySQL", "Bootstrap"],
    link: "https://github.com/Fahad350/FYP-in-php/blob/main/4%20Final%20Deliverable/bc190402608/EEMIS1-min.gif",
  },
  {
    id: 6,
    logo: "/NoteKeeper.png",
    name: "Notes",
    title: "Note Keeping App in MERN",
    detail: "CRUD operations with state management across the app.",
    tags: ["MongoDB", "React", "Node"],
    link: "https://github.com/Fahad350/NoteKeepingApp",
  },
];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  // Filters are derived from the projects themselves, so adding a project
  // automatically adds its stack to the filter bar.
  const filters = useMemo(() => {
    const all = new Set(projects.flatMap((p) => p.tags));
    return ["All", ...[...all].sort()];
  }, []);

  // Modal: lock the page and honour Escape.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    document.body.classList.add("app-locked");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("app-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.tags.includes(filter)),
    [filter]
  );

  return (
    <Section id="Portfolio" wide>
      <SectionHeading
        eyebrow="My Work"
        title="Portfolio"
        subtitle="A selection of projects I've built and shipped"
      />

      {/* Filter bar */}
      <Reveal direction="none" className="mb-10">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="flex items-center gap-1.5 font-mono-ui text-[0.65rem] uppercase tracking-[0.2em] t-muted mr-1">
            <FiFilter size={12} /> Filter
          </span>
          {filters.map((tag) => {
            const isActive = filter === tag;
            return (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                aria-pressed={isActive}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors duration-300 border ${
                  isActive
                    ? "text-white border-transparent"
                    : "t-body border-hair hover:t-accent"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tag}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard className="group h-full flex flex-col overflow-hidden !rounded-2xl">
                <div className="relative h-44 overflow-hidden bg-[rgb(var(--surface)/var(--surface-alpha-2))]">
                  <img
                    src={project.logo}
                    alt={`${project.name} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                  <button
                    onClick={() => setSelected(project)}
                    aria-label={`View details for ${project.name}`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full glass flex items-center justify-center
                               t-accent opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0
                               transition-all duration-300 cursor-pointer"
                  >
                    <FiMaximize2 size={14} />
                  </button>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-lg t-head">
                    {project.name}
                  </h3>
                  <p className="t-accent text-sm font-medium">{project.title}</p>
                  <p className="text-sm t-muted mt-2 leading-relaxed">
                    {project.detail}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="inline-flex chip !text-[0.68rem]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-hair flex items-center gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !py-2 !px-4 !text-sm flex-1"
                    >
                      <FiGithub /> Source Code
                    </a>
                    <button
                      onClick={() => setSelected(project)}
                      className="btn-ghost !py-2 !px-3 !text-sm cursor-pointer"
                      aria-label={`Details about ${project.name}`}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="text-center t-muted py-12">
          No projects use “{filter}” yet.
        </p>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[140] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              className="relative card w-full max-w-2xl max-h-[88vh] overflow-y-auto"
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass flex items-center justify-center t-body hover:t-accent cursor-pointer"
              >
                <FiX size={16} />
              </button>

              <div className="h-56 md:h-64 bg-[rgb(var(--surface)/var(--surface-alpha-2))] border-b border-hair">
                <img
                  src={selected.logo}
                  alt={`${selected.name} screenshot`}
                  className="w-full h-full object-contain p-6"
                />
              </div>

              <div className="p-6 md:p-8">
                <h3 className="font-display font-extrabold text-2xl md:text-3xl t-head">
                  {selected.name}
                </h3>
                <p className="t-accent font-medium mt-1">{selected.title}</p>
                <p className="t-body mt-4 leading-relaxed">{selected.detail}</p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="inline-flex chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 w-full"
                >
                  <FiGithub /> Source Code <FiExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

export default Portfolio;
