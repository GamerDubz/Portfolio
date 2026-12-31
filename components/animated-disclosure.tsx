"use client";

import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function AnimatedDisclosure({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  return (
    <div className="animated-disclosure">
      <button type="button" className="disclosure-toggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setIsOpen(value => !value)}>
        <span aria-hidden="true" className={isOpen ? "disclosure-marker is-open" : "disclosure-marker"}>›</span>
        {heading}
      </button>
      <motion.div id={panelId} inert={!isOpen} initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="disclosure-content">
        <div className="disclosure-inner">{children}</div>
      </motion.div>
    </div>
  );
}
