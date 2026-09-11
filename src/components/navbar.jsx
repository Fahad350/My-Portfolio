import React, { useEffect, useState } from "react";
import pic from "../../public/nav1.jpeg";
import { FiMenu } from "react-icons/fi";
import { IoCloseCircle } from "react-icons/io5";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  const menuItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Portfolio" },
    { id: 4, text: "Experience" },
    { id: 5, text: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navbarVariant = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8 } },
  };

  const menuItemVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const mobileMenuVariant = {
    hidden: { x: "-100%" },
    visible: { x: 0, transition: { type: "spring", stiffness: 120 } },
    exit: { x: "-100%", transition: { type: "spring", stiffness: 120 } },
  };

  return (
    <>
      {/* Navbar */}
      <motion.div
        className={`w-full px-6 md:px-20 fixed top-0 left-0 right-0 z-40 text-gray-200 transition-all duration-300
          ${
            scrolled
              ? "h-16 glass shadow-lg shadow-black/30"
              : "h-20 bg-transparent border-b border-transparent"
          }`}
        initial="hidden"
        animate="visible"
        variants={navbarVariant}
      >
        <div className="flex justify-between items-center h-full">
          {/* Logo + Text */}
          <div className="flex space-x-3 items-center">
            <div className="h-11 w-11 rounded-full cursor-pointer relative ring-2 ring-cyan-400/40 hover:ring-cyan-400 transition-all duration-300">
              <img
                src={pic}
                className="h-full w-full rounded-full object-cover object-top"
                alt="profile"
              />
            </div>

            <a
              href="https://github.com/Fahad350"
              target="_blank"
              rel="noreferrer"
            >
              <h1 className="font-semibold cursor-pointer text-lg md:text-xl gradient-text">
                Fahad Hashmi
              </h1>
              <p className="text-xs md:text-sm text-gray-400 -mt-1">
                Web Developer
              </p>
            </a>
          </div>

          {/* Desktop Menu */}
          <div>
            <motion.ul
              className="hidden md:flex space-x-8"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
              }}
            >
              {menuItems.map(({ id, text }) => (
                <motion.li
                  key={id}
                  className="relative cursor-pointer group"
                  variants={menuItemVariant}
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    spy={true}
                    onSetActive={() => setActive(text)}
                    className={`transition-colors duration-300 ${
                      active === text
                        ? "text-cyan-400"
                        : "text-gray-300 group-hover:text-white"
                    }`}
                  >
                    {text}
                  </Link>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-300 ${
                      active === text ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </motion.li>
              ))}
            </motion.ul>

            {/* Mobile Menu Button */}
            <div
              className="md:hidden text-gray-200 hover:text-cyan-400 cursor-pointer transition-colors"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <IoCloseCircle size={26} /> : <FiMenu size={26} />}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              className="md:hidden fixed inset-0 bg-black/60 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.ul
              className="md:hidden flex flex-col h-screen fixed top-0 left-0 w-64 px-6 py-12
                          glass text-gray-100 z-50 items-start space-y-6 text-xl"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={mobileMenuVariant}
            >
              {menuItems.map(({ id, text }) => (
                <motion.li
                  key={id}
                  className="hover:text-cyan-400 cursor-pointer font-semibold transition-colors"
                  variants={menuItemVariant}
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    activeClass="active"
                    onClick={() => setMenu(false)}
                  >
                    {text}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
