import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import pic from "../../public/pro.jpeg";
import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagramSquare,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { SiExpress } from "react-icons/si";
import { ReactTyped } from "react-typed";

function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      name="Home"
      className="max-w-screen overflow-x-hidden mx-auto px-4 md:px-20 pt-32 pb-16 min-h-screen flex items-center"
    >
      <div className="flex flex-col md:flex-row flex-wrap items-center w-full">
        <motion.div
          className="md:w-1/2 space-y-4 order-2 md:order-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-xs md:text-sm font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-1">
            Welcome to my portfolio
          </span>

          <div className="flex flex-wrap gap-x-2 text-3xl md:text-5xl font-bold text-white">
            <h1>Hello, I'm a</h1>
            <ReactTyped
              className="gradient-text font-extrabold"
              strings={["Developer", "Programmer", "Coder"]}
              typeSpeed={40}
              backSpeed={50}
              loop={true}
            />
          </div>

          <p className="text-sm md:text-base text-justify text-gray-400 leading-relaxed max-w-xl">
            I'm a passionate web developer with 6+ months of hands-on experience
            in both front-end and back-end development, dedicated to creating
            dynamic, responsive, and user-friendly websites that exceed client
            expectations. Proficient in the MERN Stack (MongoDB, Express.Js,
            React.Js, Node.Js), I have successfully built various projects that
            showcase my ability to design and implement robust full-stack
            solutions. I possess a strong understanding of Object-Oriented
            Programming (OOP) and Data Structures & Algorithms (DSA), and I
            thrive in collaborative environments, tackling complex challenges
            and delivering high-quality projects.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="Portfolio" smooth={true} duration={500} offset={-70}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-semibold px-6 py-2.5 rounded-lg shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                View My Work
              </motion.button>
            </Link>
            <Link to="Contact" smooth={true} duration={500} offset={-70}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass text-gray-200 font-semibold px-6 py-2.5 rounded-lg cursor-pointer hover:border-cyan-400/40"
              >
                Contact Me
              </motion.button>
            </Link>
          </div>

          {/* Social Media Icons */}
          <motion.div
            className="flex flex-col md:flex-row flex-wrap gap-6 md:gap-0 justify-between items-start md:items-center pt-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="space-y-2">
              <h4 className="font-bold text-cyan-400 text-sm uppercase tracking-wide">
                Available On
              </h4>
              <ul className="flex flex-wrap gap-3">
                <li>
                  <a
                    href="https://www.linkedin.com/in/%20fahad-hashmi-959248248"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin
                      className="text-gray-400 hover:scale-125 duration-300 cursor-pointer hover:text-blue-400"
                      size={22}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Fahad350"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub
                      className="text-gray-400 hover:text-white hover:scale-125 duration-300 cursor-pointer"
                      size={22}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFacebook
                      className="text-gray-400 hover:text-blue-400 hover:scale-125 duration-300 cursor-pointer"
                      size={22}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaInstagramSquare
                      className="text-gray-400 hover:text-pink-400 hover:scale-125 duration-300 cursor-pointer"
                      size={22}
                    />
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-cyan-400 text-sm uppercase tracking-wide">
                Currently Working On
              </h4>
              <ul className="flex flex-wrap gap-4">
                <li>
                  <a href="https://www.mongodb.com/" target="_blank" rel="noopener noreferrer">
                    <DiMongodb
                      className="text-gray-400 hover:text-green-400 hover:scale-125 duration-300 cursor-pointer"
                      size={24}
                    />
                  </a>
                </li>
                <li>
                  <a href="https://expressjs.com/" target="_blank" rel="noopener noreferrer">
                    <SiExpress
                      className="text-gray-400 hover:text-white hover:scale-125 duration-300 cursor-pointer"
                      size={24}
                    />
                  </a>
                </li>
                <li>
                  <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">
                    <FaReact
                      className="text-gray-400 hover:text-cyan-400 hover:scale-125 duration-300 cursor-pointer"
                      size={24}
                    />
                  </a>
                </li>
                <li>
                  <a href="https://nodejs.org/en" target="_blank" rel="noopener noreferrer">
                    <FaNodeJs
                      className="text-gray-400 hover:text-green-400 hover:scale-125 duration-300 cursor-pointer"
                      size={24}
                    />
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="md:w-1/2 mt-8 md:mt-0 order-1 md:order-2 flex justify-center"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 rounded-full blur-2xl opacity-30 animate-pulse" />
            <a href="https://github.com/Fahad350" target="_blank" rel="noopener noreferrer">
              <div className="relative rounded-full overflow-hidden md:w-[380px] md:h-[380px] w-[260px] h-[260px] ring-4 ring-white/10">
                <img
                  src={pic}
                  className="w-full h-full object-cover object-top hover:scale-110 duration-500"
                  alt="profile"
                />
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
