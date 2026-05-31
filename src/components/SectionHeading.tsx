"use client";

import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-14 text-center">
      <Reveal>
        <span className="inline-block rounded-full border border-border bg-card/50 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-muted">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
