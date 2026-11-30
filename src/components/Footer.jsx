import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagramSquare,
} from "react-icons/fa";
import { FiPhone, FiMail, FiArrowUpRight } from "react-icons/fi";
import Reveal from "../ui/Reveal";

const socialLinks = [
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/%20fahad-hashmi-959248248",
    color: "hover:text-[#0a66c2]",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    link: "https://github.com/Fahad350",
    color: "hover:t-head",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    link: "https://www.facebook.com/",
    color: "hover:text-[#1877f2]",
  },
  {
    icon: FaInstagramSquare,
    label: "Instagram",
    link: "https://www.instagram.com/",
    color: "hover:text-pink-500",
  },
];

const navLinks = ["Home", "About", "Portfolio", "Experience", "Contact"];

function Footer() {
  return (
    <footer
      name="Footer"
      className="relative px-5 sm:px-8 md:px-16 lg:px-20 pb-8 pt-12"
    >
      <div className="mx-auto max-w-screen-2xl card overflow-hidden">
        {/* Top gradient hairline */}
        <span className="block h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />

        <div className="px-6 md:px-12 py-12">
          <Reveal direction="none">
            <h2 className="font-display font-bold text-2xl md:text-4xl gradient-text text-center">
              Let's Connect
            </h2>
          </Reveal>

          {/* Social icons */}
          <motion.ul
            className="flex flex-wrap justify-center items-center mt-7 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
          >
            {socialLinks.map(({ icon: Icon, label, link, color }) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 18, scale: 0.85 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  whileHover={{ y: -5, scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  className={`w-11 h-11 rounded-xl glass flex items-center justify-center t-muted transition-colors duration-300 ${color}`}
                >
                  <Icon size={19} />
                </motion.a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Contact info */}
          <Reveal delay={0.15} className="mt-9">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
              <a
                href="tel:+923030220875"
                className="flex items-center gap-2.5 t-muted hover:t-accent transition-colors text-sm"
              >
                <FiPhone size={15} />
                <span>+92 303-0220 875</span>
              </a>

              <a
                href="mailto:fahadhashmi350@gmail.com"
                className="flex items-center gap-2.5 t-muted hover:t-accent transition-colors text-sm group"
              >
                <FiMail size={16} />
                <span>fahadhashmi350@gmail.com</span>
                <FiArrowUpRight
                  size={13}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
          </Reveal>

          {/* Quick nav */}
          <Reveal delay={0.2} className="mt-9">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {navLinks.map((text) => (
                <li key={text}>
                  <Link
                    to={text}
                    smooth
                    duration={700}
                    offset={-80}
                    className="font-mono-ui text-[0.7rem] uppercase tracking-[0.18em] t-muted hover:t-accent cursor-pointer transition-colors"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <hr className="divider my-8" />

          <Reveal delay={0.25} direction="none">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center">
              <p className="text-xs t-muted">
                &copy; 2025 All Rights Reserved by{" "}
                <span className="t-head font-medium">Fahad Hashmi</span>
              </p>
              <p className="font-mono-ui text-[0.65rem] t-muted tracking-wide">
                Built with React · Tailwind CSS · Framer Motion
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
