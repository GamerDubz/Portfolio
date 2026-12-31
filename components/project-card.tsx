import Image from "next/image";
import { ArrowUpRight, Code } from "lucide-react";
import type { Project } from "@/lib/content/projects";
import { withBasePath } from "@/lib/base-path";
import { EuropeanNightsIcon } from "./project-icons/european-nights-icon";
import { SvgTo3dIcon } from "./project-icons/svg-to-3d-icon";

const FALLBACK_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "european-nights": EuropeanNightsIcon,
  "svg-to-3d-converter": SvgTo3dIcon,
};

export function ProjectCard({ project }: { project: Project }) {
  const FallbackIcon = FALLBACK_ICONS[project.slug];

  return (
    <article className="project-card">
      <div className="project-card-icon">
        {project.iconSrc ? (
          <Image
            src={withBasePath(project.iconSrc)}
            alt=""
            width={32}
            height={32}
            aria-hidden="true"
          />
        ) : FallbackIcon ? (
          <FallbackIcon className="h-[22px] w-[22px]" />
        ) : null}
      </div>
      <h3 className="project-card-title">{project.name}</h3>
      <p className="project-card-description">
        {project.description}
      </p>
      <div className="project-card-links">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-(--color-ink) hover:text-(--color-accent)"
        >
          Live <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-(--color-ink-soft) hover:text-(--color-accent)"
            aria-label={`${project.name} source code on GitHub`}
          >
            <Code size={14} aria-hidden="true" /> Code
          </a>
        )}
      </div>
    </article>
  );
}
