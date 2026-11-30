import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiRubyonrails,
  SiRuby,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiShopify,
} from "react-icons/si";
import { TbApi, TbPlugConnected } from "react-icons/tb";
import { FiRefreshCw, FiPackage, FiZap } from "react-icons/fi";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/**
 * Each entry carries its own brand colour, which drives the icon tint, the
 * hover glow and the border — so the grid reads as one system while still
 * being instantly scannable by logo.
 */
const tech = [
  // Frontend
  { name: "React JS", icon: SiReact, color: "#61DAFB", group: "Frontend", link: "https://react.dev" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", group: "Frontend", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "Redux", icon: SiRedux, color: "#764ABC", group: "Frontend", link: "https://redux.js.org" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8", group: "Frontend", link: "https://tailwindcss.com" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26", group: "Frontend", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS", icon: SiCss3, color: "#1572B6", group: "Frontend", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3", group: "Frontend", link: "https://getbootstrap.com" },

  // Backend
  { name: "Ruby on Rails", icon: SiRubyonrails, color: "#D30001", group: "Backend", link: "https://rubyonrails.org" },
  { name: "Ruby", icon: SiRuby, color: "#CC342D", group: "Backend", link: "https://www.ruby-lang.org" },
  { name: "Node JS", icon: SiNodedotjs, color: "#5FA04E", group: "Backend", link: "https://nodejs.org" },
  { name: "Express JS", icon: SiExpress, color: "#9CA3AF", group: "Backend", link: "https://expressjs.com" },
  { name: "GraphQL", icon: SiGraphql, color: "#E10098", group: "Backend", link: "https://graphql.org" },
  { name: "Rest API", icon: TbApi, color: "#22D3EE", group: "Backend", link: "https://www.redhat.com/en/topics/api/what-is-a-rest-api" },

  // Databases
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", group: "Databases", link: "https://www.postgresql.org" },
  { name: "Mongo DB", icon: SiMongodb, color: "#47A248", group: "Databases", link: "https://www.mongodb.com" },
  { name: "Mysql", icon: SiMysql, color: "#00758F", group: "Databases", link: "https://www.mysql.com" },

  // Commerce
  { name: "Shopify", icon: SiShopify, color: "#95BF47", group: "Commerce", link: "https://www.shopify.com" },
  { name: "Shopify API", icon: TbPlugConnected, color: "#5E8E3E", group: "Commerce", link: "https://shopify.dev/docs/api" },
];

const GROUPS = ["All", "Frontend", "Backend", "Databases", "Commerce"];

const highlights = [
  {
    icon: FiRefreshCw,
    title: "Inventory Sync App",
    body: "A Shopify inventory synchronisation app built on Ruby on Rails — keeping stock levels consistent across stores through the Shopify Admin API.",
  },
  {
    icon: FiPackage,
    title: "Shopify Integrations",
    body: "Working with the Shopify REST and GraphQL Admin APIs: products, variants, inventory levels and webhook-driven updates.",
  },
  {
    icon: FiZap,
    title: "Full-Stack MERN",
    body: "End-to-end JavaScript products with React, Node and Express on MongoDB — authentication, REST APIs and admin panels.",
  },
];

function TechCard({ item, index }) {
  const { name, icon: Icon, color, link } = item;

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      layout
      initial={{ opacity: 0, y: 28, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.18 } }}
      transition={{
        duration: 0.5,
        delay: (index % 6) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      style={{ "--brand": color }}
      className="tech-card group relative flex flex-col items-center justify-center gap-3
                 w-full aspect-square p-4 rounded-2xl cursor-pointer overflow-hidden"
      aria-label={name}
    >
      {/* Brand-tinted wash, revealed on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--brand) 26%, transparent), transparent 70%)",
        }}
      />

      <Icon
        size={34}
        className="relative transition-all duration-500 group-hover:scale-115 group-hover:-rotate-6"
        style={{ color }}
      />

      <span className="relative font-display font-semibold text-xs sm:text-sm t-body text-center leading-tight group-hover:t-head transition-colors">
        {name}
      </span>
    </motion.a>
  );
}

function Experience() {
  const [group, setGroup] = useState("All");

  const visible = useMemo(
    () => (group === "All" ? tech : tech.filter((t) => t.group === group)),
    [group]
  );

  return (
    <Section id="Experience" wide>
      <SectionHeading
        eyebrow="Toolbox"
        title="Experience"
        subtitle="I have solid, hands-on experience with these technologies — across the MERN stack, Ruby on Rails, and Shopify app development."
      />

      {/* Highlights */}
      <div className="grid md:grid-cols-3 gap-5 mb-14">
        {highlights.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div
              className="card spotlight h-full p-6"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <span className="w-11 h-11 rounded-xl glass flex items-center justify-center t-accent mb-4">
                <Icon size={18} />
              </span>
              <h3 className="font-display font-bold text-lg t-head mb-2">{title}</h3>
              <p className="text-sm t-muted leading-relaxed">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Group filter */}
      <Reveal direction="none" className="mb-9">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {GROUPS.map((g) => {
            const isActive = group === g;
            const count =
              g === "All" ? tech.length : tech.filter((t) => t.group === g).length;
            return (
              <button
                key={g}
                onClick={() => setGroup(g)}
                aria-pressed={isActive}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-colors duration-300 border ${
                  isActive
                    ? "text-white border-transparent"
                    : "t-body border-hair hover:t-accent"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {g}
                  <span className="ml-1.5 opacity-60 font-mono-ui">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Tech grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <TechCard key={item.name} item={item} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Marquee */}
      <Reveal direction="none" delay={0.15} className="mt-14">
        <div className="marquee-wrap relative overflow-hidden mask-fade-x py-4">
          <div className="marquee gap-10 items-center">
            {[...tech, ...tech].map(({ name, icon: Icon, color }, i) => (
              <div
                key={`${name}-${i}`}
                className="flex items-center gap-2.5 shrink-0 opacity-55 hover:opacity-100 transition-opacity"
              >
                <Icon size={20} style={{ color }} />
                <span className="font-mono-ui text-xs uppercase tracking-[0.18em] t-muted whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default Experience;
