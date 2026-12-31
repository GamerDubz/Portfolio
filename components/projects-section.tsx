"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/content/projects";
import { paginate } from "@/lib/pagination";
import { ProjectCard } from "./project-card";
import { PaginationControls } from "./pagination-controls";
import { Reveal } from "./reveal";

const PAGE_SIZE = 6;

export function ProjectsSection() {
  const [page, setPage] = useState(0);
  const { pageItems, totalPages, currentPage } = paginate(
    projects,
    PAGE_SIZE,
    page,
  );
  const shouldReduceMotion = useReducedMotion();
  const pageTransition = {
    duration: shouldReduceMotion ? 0 : 0.3,
    ease: "easeOut" as const,
  };

  return (
    <section id="projects">
      <Reveal>
        <h2>Project archive</h2>
        <p className="mt-2 max-w-2xl text-(--color-ink-soft)">
          {projects.length} side projects and experiments.
        </p>
      </Reveal>
      <div className="relative mt-10 overflow-hidden py-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: shouldReduceMotion ? 0 : -24 }}
            transition={pageTransition}
            drag="x"
            dragElastic={0.15}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_event, info) => {
              if (info.offset.x < -60) {
                setPage((p) => Math.min(p + 1, totalPages - 1));
              } else if (info.offset.x > 60) {
                setPage((p) => Math.max(0, p - 1));
              }
            }}
            className="archive-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pageItems.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <article className="pharmacy-project">
        <h3>
          <a href="https://maxwellpharmacy.co.za/">Maxwell Centre Pharmacy ↗</a>
        </h3>
        <p>
          A website I designed and built for a pharmacy, helping customers find
          the business and learn about its services.
        </p>
      </article>
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={() => setPage((p) => Math.max(0, p - 1))}
        onNext={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
      />
    </section>
  );
}
