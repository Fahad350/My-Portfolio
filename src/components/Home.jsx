import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagramSquare,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { SiRubyonrails, SiShopify, SiPostgresql } from "react-icons/si";
import { FiArrowRight, FiMail, FiChevronDown } from "react-icons/fi";
import { ReactTyped } from "react-typed";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";

const socials = [
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/%20fahad-hashmi-959248248",
    hover: "hover:text-[#0a66c2]",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/Fahad350",
    hover: "hover:t-head",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    href: "https://www.facebook.com/",
    hover: "hover:text-[#1877f2]",
  },
  {
    icon: FaInstagramSquare,
    label: "Instagram",
    href: "https://www.instagram.com/",
    hover: "hover:text-pink-500",
  },
];

const stack = [
  { icon: SiRubyonrails, label: "Ruby on Rails", href: "https://rubyonrails.org/", hover: "hover:text-[#D30001]" },
  { icon: SiShopify, label: "Shopify", href: "https://shopify.dev/docs/api", hover: "hover:text-[#95BF47]" },
  { icon: SiPostgresql, label: "PostgreSQL", href: "https://www.postgresql.org/", hover: "hover:text-[#4169E1]" },
  { icon: DiMongodb, label: "MongoDB", href: "https://www.mongodb.com/", hover: "hover:text-green-400" },
  { icon: FaReact, label: "React.js", href: "https://react.dev/", hover: "hover:text-cyan-400" },
  { icon: FaNodeJs, label: "Node.js", href: "https://nodejs.org/en", hover: "hover:text-green-500" },
];

const headline = ["Hello,", "I'm", "a"];

function Home() {
  return (
    <section
      name="Home"
      id="home"
      data-section="Home"
      aria-label="Introduction"
      className="relative px-5 sm:px-8 md:px-16 lg:px-20 pt-32 md:pt-36 pb-20 min-h-screen flex items-center"
    >
      <div className="mx-auto max-w-screen-2xl w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          {/* ---------- Copy ---------- */}
          <div className="order-2 lg:order-1 space-y-6">
            <Reveal direction="down" duration={0.6}>
              <span className="eyebrow">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inset-0 rounded-full bg-current animate-ping" />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-current" />
                </span>
                Welcome to my portfolio
              </span>
            </Reveal>

            {/* Word-by-word headline reveal */}
            <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold t-head leading-[1.12]">
              <span className="flex flex-wrap gap-x-3">
                {headline.map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 30, rotateX: -40 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      delay: 0.25 + i * 0.12,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.5 }}
                className="block mt-1"
              >
                <ReactTyped
                  className="gradient-text font-extrabold"
                  strings={["Developer", "Programmer", "Coder"]}
                  typeSpeed={55}
                  backSpeed={45}
                  backDelay={1600}
                  loop
                />
              </motion.span>
            </div>

            <Reveal delay={0.35} amount={0.1}>
              <p className="text-sm md:text-base t-muted leading-relaxed max-w-2xl">
                I'm a passionate web developer with 1 year of hands-on
                experience across both front-end and back-end development,
                dedicated to creating dynamic, responsive, and user-friendly
                applications that exceed client expectations. I work with the MERN Stack (MongoDB,
                Express.Js, React.Js, Node.Js) and with Ruby on Rails backed by
                PostgreSQL, and I build Shopify apps — including an inventory
                sync app that keeps stock levels consistent across stores
                through the Shopify REST and GraphQL Admin APIs. I possess a
                strong understanding of Object-Oriented Programming (OOP) and
                Data Structures &amp; Algorithms (DSA), and I thrive in
                collaborative environments, tackling complex challenges and
                delivering high-quality projects.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={0.45} direction="up">
              <div className="flex flex-wrap items-center gap-4">
                <Magnetic strength={0.22}>
                  <Link to="Portfolio" smooth duration={700} offset={-80}>
                    <button className="btn-primary group cursor-pointer">
                      View My Work
                      <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </Link>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <Link to="Contact" smooth duration={700} offset={-80}>
                    <button className="btn-ghost cursor-pointer">
                      <FiMail /> Contact Me
                    </button>
                  </Link>
                </Magnetic>
              </div>
            </Reveal>

            {/* Social + stack */}
            <Reveal delay={0.55} amount={0.1}>
              <div className="flex flex-col sm:flex-row flex-wrap gap-8 sm:gap-14 pt-4">
                <div className="space-y-3">
                  <h4 className="font-mono-ui font-semibold t-accent text-[0.68rem] uppercase tracking-[0.2em]">
                    Available On
                  </h4>
                  <ul className="flex flex-wrap gap-2.5">
                    {socials.map(({ icon: Icon, label, href, hover }) => (
                      <li key={label}>
                        <motion.a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          title={label}
                          whileHover={{ y: -4, scale: 1.12 }}
                          whileTap={{ scale: 0.94 }}
                          className={`w-10 h-10 rounded-xl glass flex items-center justify-center t-muted transition-colors duration-300 ${hover}`}
                        >
                          <Icon size={18} />
                        </motion.a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono-ui font-semibold t-accent text-[0.68rem] uppercase tracking-[0.2em]">
                    Currently Working On
                  </h4>
                  <ul className="flex flex-wrap gap-2.5">
                    {stack.map(({ icon: Icon, label, href, hover }) => (
                      <li key={label}>
                        <motion.a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          title={label}
                          whileHover={{ y: -4, scale: 1.12 }}
                          whileTap={{ scale: 0.94 }}
                          className={`w-10 h-10 rounded-xl glass flex items-center justify-center t-muted transition-colors duration-300 ${hover}`}
                        >
                          <Icon size={20} />
                        </motion.a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ---------- Portrait ---------- */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div className="relative animate-float">
              {/* Glow */}
              <div className="absolute -inset-6 rounded-full blur-3xl opacity-40 bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent-3),var(--accent))] animate-spin-slow" />

              {/* Rotating dashed ring */}
              <div className="absolute -inset-5 rounded-full border border-dashed border-[var(--accent-ring)] animate-spin-slow" />

              <a
                href="https://github.com/Fahad350"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fahad Hashmi on GitHub"
                className="relative block"
              >
                <div className="relative rounded-full overflow-hidden w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] lg:w-[370px] lg:h-[370px] ring-1 ring-[var(--border-strong)] shadow-[var(--shadow)]">
                  <img
                    src="/pro.jpeg"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                    alt="Portrait of Fahad Hashmi"
                    width="370"
                    height="370"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/40 to-transparent" />
                </div>
              </a>

              {/* Orbiting stack badges */}
              {stack.map(({ icon: Icon, label }, i) => {
                const angle = (i / stack.length) * Math.PI * 2;
                const r = 58;
                return (
                  <motion.div
                    key={label}
                    className="absolute w-10 h-10 -ml-5 -mt-5 rounded-xl glass items-center justify-center t-accent hidden sm:flex"
                    style={{
                      top: `${50 - Math.cos(angle) * r}%`,
                      left: `${50 + Math.sin(angle) * r}%`,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.12, type: "spring", stiffness: 240 }}
                    whileHover={{ scale: 1.2 }}
                    title={label}
                  >
                    <Icon size={18} />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="hidden md:flex justify-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <Link
            to="About"
            smooth
            duration={700}
            offset={-80}
            className="flex flex-col items-center gap-1.5 t-muted hover:t-accent cursor-pointer transition-colors group"
          >
            <span className="font-mono-ui text-[0.65rem] uppercase tracking-[0.3em]">
              Scroll
            </span>
            <motion.span
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiChevronDown size={18} />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
