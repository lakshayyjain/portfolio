"use client";

import { Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "./BrandIcons";
import { profile, socials } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <Reveal>
        <div className="glow-card relative overflow-hidden rounded-3xl border border-border bg-card/60 p-6 text-center backdrop-blur sm:p-14">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/30 blur-[80px]" />

          <span className="inline-block rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
            Contact
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something <span className="gradient-text">together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted">
            Have a project in mind, a role to fill, or just want to say hi? My
            inbox is always open.
          </p>

          <MagneticButton
            href={socials.email}
            strength={0.3}
            className="mt-8 inline-flex max-w-full items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 text-xs font-semibold text-white shadow-lg shadow-accent/25 sm:px-8 sm:text-sm"
          >
            <Mail size={18} className="shrink-0" />
            <span className="break-all">{profile.email}</span>
          </MagneticButton>

          <div className="mt-8 flex items-center justify-center gap-3">
            {socials.github && (
              <IconLink href={socials.github} label="GitHub">
                <Github size={18} />
              </IconLink>
            )}
            {socials.linkedin && (
              <IconLink href={socials.linkedin} label="LinkedIn">
                <Linkedin size={18} />
              </IconLink>
            )}
            {socials.twitter && (
              <IconLink href={socials.twitter} label="Twitter">
                <Twitter size={18} />
              </IconLink>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background/50 text-muted transition-all hover:-translate-y-1 hover:border-foreground/30 hover:text-foreground"
    >
      {children}
    </a>
  );
}
