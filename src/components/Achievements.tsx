"use client";

import { motion } from "motion/react";
import { BadgeCheck, Trophy, Code2, Star } from "lucide-react";
import { achievements, type Achievement } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { RevealGroup, RevealItem } from "./Reveal";

const icons = {
  cert: BadgeCheck,
  trophy: Trophy,
  code: Code2,
  star: Star,
} as const;

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Highlights"
        title="Certificates & Achievements"
      />

      <RevealGroup className="grid gap-5 sm:grid-cols-2" stagger={0.1}>
        {achievements.map((a) => (
          <RevealItem key={a.title}>
            <Card achievement={a} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

function Card({ achievement }: { achievement: Achievement }) {
  const Icon = icons[achievement.icon];
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="glow-card flex h-full items-start gap-4 rounded-2xl border border-border bg-card/50 p-5 backdrop-blur"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
        <Icon size={20} />
      </span>
      <div>
        <h3 className="font-semibold leading-snug">{achievement.title}</h3>
        <p className="mt-1 text-sm text-muted">{achievement.detail}</p>
      </div>
    </motion.div>
  );
}
