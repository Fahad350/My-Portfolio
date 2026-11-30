import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FiUser,
  FiMail,
  FiMessageSquare,
  FiSend,
  FiCheck,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";
import { useToast } from "../context/ToastContext";

const EMAILJS = {
  serviceId: "service_613wv8h",
  templateId: "template_sfias16",
  publicKey: "9HLD08dPo-vzBSF-G",
};

const MAX_MESSAGE = 600;

const validate = ({ user_name, user_email, message }) => {
  const errors = {};
  if (!user_name.trim()) errors.user_name = "Please tell me your name.";
  else if (user_name.trim().length < 2) errors.user_name = "That looks too short.";

  if (!user_email.trim()) errors.user_email = "An email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(user_email.trim()))
    errors.user_email = "That email address doesn't look valid.";

  if (!message.trim()) errors.message = "Don't forget the message.";
  else if (message.trim().length < 10)
    errors.message = "A little more detail would help.";

  return errors;
};

const contactChannels = [
  {
    icon: FiMail,
    label: "Email",
    value: "fahadhashmi350@gmail.com",
    href: "mailto:fahadhashmi350@gmail.com",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+92 303-0220 875",
    href: "tel:+923030220875",
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: "github.com/Fahad350",
    href: "https://github.com/Fahad350",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: "Fahad Hashmi",
    href: "https://www.linkedin.com/in/%20fahad-hashmi-959248248",
  },
];

function Field({ id, label, icon: Icon, error, align = "center", children }) {
  return (
    <div className="mb-5">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-xs font-medium t-body mb-1.5"
      >
        <Icon size={13} className="t-accent" /> {label}
      </label>
      <div className="relative">
        <Icon
          size={15}
          className={`absolute left-3.5 t-muted pointer-events-none ${
            align === "top" ? "top-3.5" : "top-1/2 -translate-y-1/2"
          }`}
        />
        {children}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-xs mt-1.5"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

function Contact() {
  const form = useRef(null);
  const { toast } = useToast();
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [values, setValues] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const found = validate(values);
    if (Object.keys(found).length) {
      setErrors(found);
      toast("Please fix the highlighted fields.", "error");
      return;
    }

    setStatus("sending");

    emailjs
      .sendForm(EMAILJS.serviceId, EMAILJS.templateId, form.current, {
        publicKey: EMAILJS.publicKey,
      })
      .then(
        () => {
          setStatus("sent");
          setValues({ user_name: "", user_email: "", message: "" });
          form.current?.reset();
          toast("Thanks! Your message is on its way.", "success");
          setTimeout(() => setStatus("idle"), 4000);
        },
        (error) => {
          setStatus("idle");
          toast(
            "Something went wrong sending that. Please email me directly.",
            "error",
            6000
          );
          console.error("EmailJS failed:", error?.text || error);
        }
      );
  };

  const remaining = MAX_MESSAGE - values.message.length;

  return (
    <Section id="Contact">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's Work Together"
        subtitle="Have a project in mind? Send me a message and I'll get back to you."
      />

      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
        {/* Channels */}
        <Reveal direction="right" className="space-y-3">
          {contactChannels.map(({ icon: Icon, label, value, href }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="card spotlight flex items-center gap-4 p-4 group !rounded-xl"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ x: 5 }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <span className="w-10 h-10 rounded-xl glass flex items-center justify-center t-accent shrink-0 group-hover:scale-110 transition-transform">
                <Icon size={16} />
              </span>
              <span className="min-w-0">
                <span className="block font-mono-ui text-[0.62rem] uppercase tracking-[0.2em] t-muted">
                  {label}
                </span>
                <span className="block text-sm t-head truncate group-hover:t-accent transition-colors">
                  {value}
                </span>
              </span>
            </motion.a>
          ))}

          <div className="card flex items-center gap-4 p-4 !rounded-xl">
            <span className="w-10 h-10 rounded-xl glass flex items-center justify-center t-accent shrink-0">
              <FiMapPin size={16} />
            </span>
            <span>
              <span className="block font-mono-ui text-[0.62rem] uppercase tracking-[0.2em] t-muted">
                Status
              </span>
              <span className="flex items-center gap-2 text-sm t-head">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
                  <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                Open to opportunities
              </span>
            </span>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal direction="left" delay={0.1}>
          <form
            ref={form}
            onSubmit={sendEmail}
            noValidate
            className="card p-6 md:p-8 text-left"
          >
            <Field
              id="user_name"
              label="Full Name"
              icon={FiUser}
              error={errors.user_name}
            >
              <input
                className={`field ${errors.user_name ? "field-err" : ""}`}
                type="text"
                id="user_name"
                name="user_name"
                value={values.user_name}
                onChange={onChange}
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={!!errors.user_name}
              />
            </Field>

            <Field
              id="user_email"
              label="Email Address"
              icon={FiMail}
              error={errors.user_email}
            >
              <input
                className={`field ${errors.user_email ? "field-err" : ""}`}
                type="email"
                id="user_email"
                name="user_email"
                value={values.user_email}
                onChange={onChange}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={!!errors.user_email}
              />
            </Field>

            <Field
              id="message"
              label="Message"
              icon={FiMessageSquare}
              error={errors.message}
              align="top"
            >
              <textarea
                className={`field !pt-3 h-32 resize-none ${
                  errors.message ? "field-err" : ""
                }`}
                id="message"
                name="message"
                maxLength={MAX_MESSAGE}
                value={values.message}
                onChange={onChange}
                placeholder="Tell me about your project…"
                aria-invalid={!!errors.message}
              />
            </Field>

            <div className="flex items-center justify-between gap-4 -mt-2 mb-5">
              <span
                className={`font-mono-ui text-[0.68rem] ${
                  remaining < 60 ? "text-amber-400" : "t-muted"
                }`}
              >
                {remaining} characters left
              </span>
            </div>

            <Magnetic strength={0.12} className="w-full">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={status !== "idle"}
                className="btn-primary w-full !py-3 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === "sending" && (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending…
                  </>
                )}
                {status === "sent" && (
                  <>
                    <FiCheck /> Message Sent!
                  </>
                )}
                {status === "idle" && (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </motion.button>
            </Magnetic>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export default Contact;
