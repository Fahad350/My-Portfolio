import React from "react";
import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagramSquare,
  FaPhoneAlt,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function Footer() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const socialLinks = [
    {
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/%20fahad-hashmi-959248248",
      color: "hover:text-blue-400",
    },
    {
      icon: FaGithub,
      link: "https://github.com/Fahad350",
      color: "hover:text-white",
    },
    {
      icon: FaFacebook,
      link: "https://www.facebook.com/",
      color: "hover:text-blue-400",
    },
    {
      icon: FaInstagramSquare,
      link: "https://www.instagram.com/",
      color: "hover:text-pink-400",
    },
  ];

  return (
    <div name="Footer" className="px-4 md:px-20 pb-8 pt-16">
      <div className="max-w-screen-2xl mx-auto glass rounded-2xl text-center py-10 px-6">
        {/* Footer Heading */}
        <motion.h1
          className="font-bold text-2xl md:text-3xl gradient-text"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          Let's Connect
        </motion.h1>

        {/* Social Icons */}
        <motion.ul
          className="flex flex-wrap justify-center items-center mt-6 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {socialLinks.map((item, index) => (
            <motion.li
              key={index}
              className="cursor-pointer"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
            >
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <item.icon
                  size={22}
                  className={`text-gray-400 hover:scale-125 duration-300 ${item.color}`}
                />
              </a>
            </motion.li>
          ))}
        </motion.ul>

        {/* Contact Info */}
        <motion.div
          className="text-gray-400 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mt-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
            <FaPhoneAlt size={14} />
            <span>+92 303-0220 875</span>
          </div>

          <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
            <HiOutlineMail size={18} />
            <a
              href="mailto:fahadhashmi350@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>fahadhashmi350@gmail.com</span>
            </a>
          </div>
        </motion.div>

        <hr className="border-white/10 my-6" />

        {/* Copyright */}
        <motion.div
          className="text-gray-500 hover:text-cyan-400 cursor-default transition-colors text-sm"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p>&copy; 2025 All Rights Reserved by Fahad Hashmi</p>
        </motion.div>
      </div>
    </div>
  );
}

export default Footer;
