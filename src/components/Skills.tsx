"use client";

import { motion } from "motion/react";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup, RevealItem } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I work with"
        subtitle="The technologies I reach for to design, build, and ship."
      />

      <RevealGroup className="grid gap-6 sm:grid-cols-2" stagger={0.12}>
        {skills.map((group) => (
          <RevealItem key={group.category}>
            <div className="glow-card h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
              <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-accent">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="cursor-default rounded-lg border border-border bg-background/60 px-3 py-1.5 text-sm text-foreground/90"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
