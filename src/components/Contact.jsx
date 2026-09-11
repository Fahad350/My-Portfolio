import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaUser, FaPaperPlane, FaCheckCircle } from "react-icons/fa";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm("service_613wv8h", "template_sfias16", form.current, {
        publicKey: "9HLD08dPo-vzBSF-G",
      })
      .then(
        () => {
          setStatus("sent");
          form.current.reset();
          setTimeout(() => setStatus("idle"), 4000);
        },
        (error) => {
          console.log("FAILED...", error.text);
          setStatus("error");
        }
      );
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const inputClass =
    "peer bg-white/5 border border-white/10 focus:border-cyan-400 outline-none text-white rounded-lg h-12 w-full px-4 pt-2 transition-colors placeholder-transparent";

  return (
    <div name="Contact" className="px-4 md:px-20 py-24">
      <div className="max-w-screen-2xl mx-auto text-center">
        <motion.div
          className="mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-1">
            Get In Touch
          </span>
        </motion.div>
        <motion.h1
          className="font-extrabold text-4xl md:text-5xl gradient-text"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          Let's Work Together
        </motion.h1>
        <motion.p
          className="text-gray-400 mt-3 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          transition={{ duration: 1 }}
        >
          Have a project in mind? Send me a message and I'll get back to you.
        </motion.p>

        <div className="flex items-center justify-center">
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            className="glass max-w-md w-full text-left rounded-2xl p-8 shadow-xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative mb-5">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 peer-focus:text-cyan-400" />
              <input
                className={`${inputClass} pl-11`}
                type="text"
                id="user_name"
                placeholder="Your Name"
                name="user_name"
                required
              />
              <label
                htmlFor="user_name"
                className="absolute left-11 top-3 text-gray-500 text-sm transition-all
                           peer-placeholder-shown:top-3 peer-placeholder-shown:text-base
                           peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-400
                           peer-focus:bg-[#0b0f1a] peer-focus:px-1"
              >
                Full Name
              </label>
            </div>

            <div className="relative mb-5">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                className={`${inputClass} pl-11`}
                type="email"
                id="user_email"
                placeholder="Your Email"
                name="user_email"
                required
              />
              <label
                htmlFor="user_email"
                className="absolute left-11 top-3 text-gray-500 text-sm transition-all
                           peer-placeholder-shown:top-3 peer-placeholder-shown:text-base
                           peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-400
                           peer-focus:bg-[#0b0f1a] peer-focus:px-1"
              >
                Email Address
              </label>
            </div>

            <div className="relative mb-6">
              <textarea
                className="peer bg-white/5 border border-white/10 focus:border-cyan-400 outline-none text-white rounded-lg h-28 w-full px-4 pt-3 transition-colors placeholder-transparent resize-none"
                id="message"
                placeholder="Your Message"
                name="message"
                required
              />
              <label
                htmlFor="message"
                className="absolute left-4 top-3 text-gray-500 text-sm transition-all
                           peer-placeholder-shown:top-3 peer-placeholder-shown:text-base
                           peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-400
                           peer-focus:bg-[#0b0f1a] peer-focus:px-1"
              >
                Message
              </label>
            </div>

            <motion.button
              whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
              whileTap={{ scale: 0.97 }}
              disabled={status === "sending"}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 disabled:opacity-60 text-white font-semibold px-4 py-3 rounded-lg cursor-pointer transition-colors"
            >
              {status === "sending" && (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              )}
              {status === "sent" && (
                <>
                  <FaCheckCircle /> Message Sent!
                </>
              )}
              {(status === "idle" || status === "error") && (
                <>
                  <FaPaperPlane /> Send Message
                </>
              )}
            </motion.button>

            {status === "error" && (
              <p className="text-red-400 text-sm mt-3 text-center">
                Something went wrong. Please try again.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
