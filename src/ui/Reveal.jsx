import React from "react";
import { motion } from "framer-motion";

const offsets = {
  up: { y: 42, x: 0 },
  down: { y: -42, x: 0 },
  left: { x: 52, y: 0 },
  right: { x: -52, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-triggered reveal wrapper. One place to tune the whole site's
 * entrance motion instead of repeating variants in every component.
 */
function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  blur = true,
  amount = 0.2,
  once = true,
  className = "",
  as = "div",
  ...rest
}) {
  const MotionTag = motion[as] || motion.div;
  const from = offsets[direction] || offsets.up;

  return (
    <MotionTag
      className={className}
      initial={{
        opacity: 0,
        ...from,
        filter: blur ? "blur(8px)" : "none",
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
