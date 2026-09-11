import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import note from "../../public/NoteKeeper.png";
import fyp from "../../public/fyp.png";
import restaurant from "../../public/Resturant.png";
import hospital from "../../public/Hospital-App.png";
import book from "../../public/BookStore.png";
import gym from "../../public/Gym-App.png";

function Portfolio() {
  const cardItem = [
    {
      id: 1,
      logo: hospital,
      name: "PulseCare",
      title: "Hospital Management System",
      detail: "CRUD application in MERN stack with an admin panel.",
      tags: ["MongoDB", "Express", "React", "Node"],
      link: "https://github.com/Fahad350/HospitalApp",
    },
    {
      id: 2,
      logo: book,
      name: "BookStore",
      title: "Book Store Application",
      detail: "MERN stack application with authentication and authorization.",
      tags: ["MongoDB", "React", "Node", "JWT"],
      link: "https://github.com/Fahad350/bookstore",
    },
    {
      id: 3,
      logo: gym,
      name: "Edge Fitness Club",
      title: "Gym Application",
      detail: "MERN stack application with authentication and authorization.",
      tags: ["MongoDB", "React", "Node", "JWT"],
      link: "https://github.com/Fahad350/Gym-Web",
    },
    {
      id: 4,
      logo: restaurant,
      name: "The Golden Fork",
      title: "Restaurant Application",
      detail: "MERN stack web application with a reservation feature.",
      tags: ["MongoDB", "React", "Node", "Express"],
      link: "https://github.com/Fahad350/Restaurant",
    },
    {
      id: 5,
      logo: fyp,
      name: "FYP (EEMIS)",
      title: "Elementary Education Management System",
      detail: "CRUD application built with PHP and MySQL.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      link: "https://github.com/Fahad350/FYP-in-php/blob/main/4%20Final%20Deliverable/bc190402608/EEMIS1-min.gif",
    },
    {
      id: 6,
      logo: note,
      name: "Notes",
      title: "Note Keeping App in MERN",
      detail: "CRUD operations with state management across the app.",
      tags: ["MongoDB", "React", "Node"],
      link: "https://github.com/Fahad350/NoteKeepingApp",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div name="Portfolio" className="px-4 md:px-20 py-24">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="text-center mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-1">
            My Work
          </span>
        </motion.div>
        <motion.h1
          className="font-extrabold text-4xl md:text-5xl gradient-text text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          Portfolio
        </motion.h1>
        <motion.p
          className="text-center text-gray-400 mt-3 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 1 }}
        >
          A selection of projects I've built and shipped
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardItem.map(({ id, logo, name, title, detail, tags, link }, index) => (
            <motion.div
              key={id}
              className="group relative glass rounded-2xl overflow-hidden shadow-xl hover:shadow-cyan-500/10 transition-shadow duration-300"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="relative h-48 overflow-hidden bg-white/5">
                <img
                  src={logo}
                  alt={name}
                  className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg text-white">{name}</h3>
                <p className="text-cyan-400 text-sm font-medium">{title}</p>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  {detail}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 px-4 py-2 rounded-lg transition-colors"
                  >
                    <FaGithub /> Source Code
                    <FaExternalLinkAlt className="text-xs opacity-70" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
