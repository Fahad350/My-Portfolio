import React from "react";
import { motion } from "framer-motion";
import { FiAward, FiTarget, FiCpu } from "react-icons/fi";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

const skills = [
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Ruby on Rails",
  "Ruby",
  "PostgreSQL",
  "Shopify API",
  "GraphQL",
  "Git & GitHub",
  "REST APIs",
  "Tailwind CSS",
  "Firebase",
  "OOP & DSA",
  "Responsive Design",
  "Problem Solving",
];

function About() {
  return (
    <Section id="About">
      <SectionHeading
        eyebrow="Get To Know Me"
        title="About Me"
        subtitle="A little background on who I am, where I studied, and what I work with."
      />

      {/* Intro */}
      <Reveal amount={0.15}>
        <p className="text-base md:text-lg t-body leading-relaxed max-w-3xl mx-auto text-center">
          Hello 👋, I'm a passionate{" "}
          <span className="font-semibold t-head">Web Developer</span> working
          across the <span className="t-accent font-semibold">MERN stack</span>{" "}
          and <span className="t-accent font-semibold">Ruby on Rails</span>, with
          a focus lately on{" "}
          <span className="t-accent font-semibold">Shopify app development</span>{" "}
          — building an inventory sync app on top of the Shopify Admin API. With
          a background in Computer Science, I strive to create impactful and
          visually stunning software solutions that leave a lasting impression.
        </p>
      </Reveal>

      {/* Education */}
      <Reveal delay={0.1} className="mt-14">
        <TiltCard className="p-6 md:p-10" max={4}>
          <div className="grid md:grid-cols-[1.4fr_0.6fr] gap-10 items-center">
            <div className="space-y-3">
              <h3 className="flex items-center gap-2.5 text-xl md:text-2xl font-bold t-accent">
                <FiAward /> Education
              </h3>
              <h4 className="font-display font-semibold t-head text-lg">
                Virtual University of Pakistan{" "}
                <span className="t-muted font-normal font-mono-ui text-sm">
                  (2019 - 2023)
                </span>
              </h4>
              <p className="t-body">
                Bachelor of Science in Computer Science (BSCS)
              </p>
              <div className="flex items-center gap-3 pt-1">
                <span className="t-muted text-sm">CGPA</span>
                <span className="font-display font-bold t-head text-lg">3.55</span>
                <span className="flex-1 max-w-[180px] h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                  <motion.span
                    className="block h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(3.55 / 4) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  />
                </span>
              </div>
            </div>

            <div className="flex justify-center">
              <a
                href="https://www.vu.edu.pk/"
                target="_blank"
                rel="noreferrer"
                aria-label="Virtual University of Pakistan"
              >
                <motion.img
                  src="/vu.png"
                  whileHover={{ scale: 1.07, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="rounded-full ring-1 ring-[var(--border-strong)] shadow-[var(--shadow)]
                             w-28 h-28 md:w-40 md:h-40 object-contain bg-white p-3"
                  alt="Virtual University of Pakistan logo"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>
        </TiltCard>
      </Reveal>

      {/* Skills */}
      <div className="mt-14">
        <Reveal>
          <h3 className="flex items-center justify-center gap-2.5 text-xl md:text-2xl font-bold t-accent mb-7">
            <FiCpu /> Skills &amp; Expertise
          </h3>
        </Reveal>

        <motion.div
          className="flex flex-wrap justify-center gap-2.5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ visible: { transition: { staggerChildren: 0.045 } } }}
        >
          {skills.map((skill) => (
            <motion.span
              key={skill}
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 14 },
                visible: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.07, y: -4 }}
              className="inline-flex chip !text-sm !px-4 !py-2 cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Mission */}
      <Reveal delay={0.1} className="mt-14">
        <div className="card p-8 md:p-12 text-center spotlight">
          <h3 className="flex items-center justify-center gap-2.5 text-xl md:text-2xl font-bold t-accent mb-4">
            <FiTarget /> Mission Statement
          </h3>
          <p className="text-base md:text-lg t-body leading-relaxed max-w-3xl mx-auto">
            My mission is to leverage my skills and creativity to deliver{" "}
            <span className="font-semibold t-accent">innovative web solutions</span>{" "}
            that exceed client expectations and contribute positively to the
            digital landscape. I'm committed to continuous learning, always
            seeking new challenges and opportunities to expand my horizons.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

export default About;
