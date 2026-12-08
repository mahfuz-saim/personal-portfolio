"use client";

import { Children } from "react";
import { motion } from "motion/react";

/** Staggers its direct children into view on first paint. */
export function HeroIntro({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09 } } }}>
      {Children.map(children, (child) => (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
            show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
