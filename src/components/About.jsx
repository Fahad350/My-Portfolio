import React from "react";
import { motion } from "framer-motion";
import pics from "../../public/vu.png";

function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const skills = [
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git & GitHub",
    "REST APIs",
    "Tailwind CSS",
    "Firebase",
    "OOP & DSA",
    "Responsive Design",
    "Problem Solving",
  ];

  return (
    <div name="About" className="px-4 md:px-20 py-24">
      <motion.div
        className="max-w-screen-xl mx-auto glass rounded-3xl shadow-2xl shadow-black/30 px-6 md:px-16 py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        variants={fadeInUp}
      >
        {/* Heading */}
        <motion.div className="text-center mb-4" variants={fadeInUp}>
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-1">
            Get To Know Me
          </span>
        </motion.div>
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold mb-6 text-center gradient-text"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h1>

        {/* Intro Section */}
        <motion.p
          className="text-lg text-justify text-gray-300 leading-relaxed max-w-3xl mx-auto"
          variants={fadeInUp}
          transition={{ duration: 1 }}
        >
          Hello 👋, I'm a passionate{" "}
          <span className="font-semibold text-white">Web Developer</span> with
          a strong focus on the{" "}
          <span className="text-cyan-400">MERN stack</span>. With a background
          in Computer Science, I strive to create impactful and visually
          stunning software solutions that leave a lasting impression.
        </motion.p>

        {/* Education Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14 items-center bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-10"
          variants={fadeInUp}
          transition={{ duration: 1.2 }}
        >
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-cyan-400">Education</h2>
            <h3 className="font-semibold text-white">
              Virtual University of Pakistan{" "}
              <span className="text-gray-400 font-normal">(2019 - 2023)</span>
            </h3>
            <p className="text-gray-400">
              Bachelor of Science in Computer Science (BSCS)
            </p>
            <p className="text-gray-400">
              CGPA: <span className="font-semibold text-white">3.55</span>
            </p>
          </div>

          <div className="flex justify-center">
            <a href="https://www.vu.edu.pk/" target="_blank" rel="noreferrer">
              <motion.img
                src={pics}
                whileHover={{ scale: 1.08, rotate: 2 }}
                className="rounded-full shadow-lg shadow-cyan-500/10 ring-4 ring-white/10 w-32 h-32 md:w-44 md:h-44 object-contain bg-white/90 p-3 transition-transform duration-300"
                alt="Virtual University Logo"
              />
            </a>
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          className="mt-14"
          variants={fadeInUp}
          transition={{ duration: 1.4 }}
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center">
            Skills & Expertise
          </h2>
          <motion.div
            className="flex flex-wrap justify-center gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          >
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 },
                }}
                whileHover={{ scale: 1.08, y: -3 }}
                className="px-4 py-2 rounded-full text-sm font-medium text-gray-200 bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:text-cyan-300 cursor-default transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          className="mt-14 text-center"
          variants={fadeInUp}
          transition={{ duration: 1.6 }}
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">
            Mission Statement
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            My mission is to leverage my skills and creativity to deliver{" "}
            <span className="font-semibold text-cyan-400">
              innovative web solutions
            </span>{" "}
            that exceed client expectations and contribute positively to the
            digital landscape. I'm committed to continuous learning, always
            seeking new challenges and opportunities to expand my horizons.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default About;
