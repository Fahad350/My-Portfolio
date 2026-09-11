import React from "react";
import { motion } from "framer-motion";
import nodejs from "../../public/node.png";
import expressjs from "../../public/express.png";
import reactjs from "../../public/react.jpg";
import mongodb from "../../public/mongo.png";
import sql from "../../public/sql.png";
import redux from "../../public/redux.png";
import html from "../../public/html.png";
import css from "../../public/css.png";
import javascript from "../../public/js.png";
import bootstrap from "../../public/bootstrap.png";
import tailwind from "../../public/tailwind.png";
import api from "../../public/api.png";

function Experience() {
  const cardItem = [
    { id: 1, logo: nodejs, name: "Node JS", link: "https://nodejs.org" },
    { id: 2, logo: expressjs, name: "Express JS", link: "https://expressjs.com" },
    { id: 3, logo: reactjs, name: "React JS", link: "https://reactjs.org" },
    { id: 4, logo: mongodb, name: "Mongo DB", link: "https://www.mongodb.com" },
    { id: 5, logo: sql, name: "Mysql", link: "https://www.mysql.com" },
    { id: 6, logo: tailwind, name: "Tailwind CSS", link: "https://tailwindcss.com" },
    {
      id: 7,
      logo: javascript,
      name: "JavaScript",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
    { id: 8, logo: redux, name: "Redux", link: "https://redux.js.org" },
    {
      id: 9,
      logo: html,
      name: "HTML",
      link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    },
    {
      id: 10,
      logo: css,
      name: "CSS",
      link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    },
    { id: 11, logo: bootstrap, name: "Bootstrap", link: "https://getbootstrap.com" },
    {
      id: 12,
      logo: api,
      name: "Rest API",
      link: "https://www.redhat.com/en/topics/api/what-is-a-rest-api",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div name="Experience" className="px-4 md:px-20 py-24">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="text-center mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-1">
            Toolbox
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
          Experience
        </motion.h1>
        <motion.p
          className="text-center text-gray-400 mt-3 mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 1 }}
        >
          I have solid, hands-on experience with these technologies
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5 justify-items-center">
          {cardItem.map(({ id, logo, name, link }, index) => (
            <motion.a
              key={id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl cursor-pointer flex flex-col items-center justify-center text-center
                         w-full aspect-square p-4 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.04 }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <img
                src={logo}
                alt={name}
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-2 object-contain"
              />
              <div className="font-semibold text-xs sm:text-sm md:text-base text-gray-200">
                {name}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
