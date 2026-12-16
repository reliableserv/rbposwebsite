import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Divider = () => {
  const reduce = useReducedMotion() ?? false;

  const still: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  };

  const reveal = reduce ? still : item;
  return (
    <motion.div
      variants={reveal}
      className="my-14 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-400 via-blue-500 to-green-500 sm:my-5"
    />
  );
};

export default Divider;
