"use client";

import { motion } from "motion/react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="Journey" title="Experience & Education" />

      <div className="relative">
        {/* animated vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-transparent sm:left-[9px]"
        />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 0.08} direction="left">
              <div className="relative pl-8 sm:pl-10">
                <span
                  className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 ${
                    job.current
                      ? "border-accent bg-accent shadow-[0_0_0_4px] shadow-accent/20"
                      : "border-border bg-card"
                  }`}
                >
                  {job.current && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
                  )}
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold">
                    {job.role}{" "}
                    <span className="text-muted">· {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {job.period}
                  </span>
                </div>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                  {job.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
