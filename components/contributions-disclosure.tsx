"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function ContributionsDisclosure({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  return (
    <div className="stars-disclosure" id="merged-contributions">
      <button className="stars-toggle" type="button" aria-expanded={isOpen} aria-controls="contribution-panel" onClick={() => setIsOpen(value => !value)}>
        {heading}
      </button>
      <motion.div id="contribution-panel" className="contribution-panel" inert={!isOpen}
        initial={false} animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    </div>
  );
}
