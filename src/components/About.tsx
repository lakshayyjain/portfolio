"use client";

import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export function About() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="About" title="A bit about me" />

      <div className="grid items-center gap-12 md:grid-cols-[280px_1fr]">
        {/* Avatar / initials card */}
        <Reveal direction="right" className="mx-auto">
          <div className="glow-card relative aspect-square w-56 overflow-hidden rounded-3xl border border-border bg-card sm:w-64">
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-accent/20 to-accent-2/20">
                <span className="bg-gradient-to-br from-accent to-accent-2 bg-clip-text font-mono text-6xl font-bold text-transparent">
                  {initials}
                </span>
              </div>
            )}
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-pretty text-lg leading-relaxed text-muted">
              {profile.about}
            </p>
          </Reveal>

          {profile.location && (
            <Reveal delay={0.1}>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
                <MapPin size={16} className="text-accent" />
                {profile.location}
              </p>
            </Reveal>
          )}

          <RevealGroup className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <RevealItem key={s.label}>
                <div className="rounded-2xl border border-border bg-card/50 p-3 text-center backdrop-blur sm:p-4">
                  <div className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[11px] text-muted sm:text-xs">{s.label}</div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
