"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Github } from "./BrandIcons";
import { projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup, RevealItem } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Work"
        title="Featured projects"
        subtitle="A few things I've built. Hover for a closer look."
      />

      <RevealGroup className="grid gap-6 md:grid-cols-2" stagger={0.12}>
        {projects.map((p) => (
          <RevealItem key={p.title}>
            <ProjectCard project={p} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  // pointer position for the radial spotlight
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, ${
    project.gradient?.[0] ?? "#8b5cf6"
  }22, transparent 60%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 12);
    rx.set((0.5 - py) * 12);
    mx.set(px * 100);
    my.set(py * 100);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
    mx.set(50);
    my.set(50);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.985 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="glow-card group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur [transform-style:preserve-3d]"
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative" style={{ transform: "translateZ(40px)" }}>
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <div className="flex gap-2">
            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source`}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-background/60 text-muted transition-colors hover:text-foreground"
              >
                <Github size={16} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live`}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-background/60 text-muted transition-colors hover:text-foreground"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <p className="text-pretty text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-md bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
