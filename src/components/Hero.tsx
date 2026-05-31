"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowDown, Mail, FileText } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { profile, socials } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = profile.roles.length ? profile.roles : [profile.role];

  useEffect(() => {
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      2600
    );
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-6 text-center"
    >
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.div
          variants={item}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
          Available for new opportunities
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-2 text-lg text-muted sm:text-2xl"
        >
          <span>I&apos;m a</span>
          <span className="relative inline-flex justify-center text-left font-semibold text-foreground">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="hero-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25"
          >
            View my work
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-7 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-foreground/30"
          >
            Get in touch
          </MagneticButton>
          {profile.resumeUrl && (
            <MagneticButton
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-7 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-foreground/30"
            >
              <FileText size={16} /> Resume
            </MagneticButton>
          )}
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center justify-center gap-3"
        >
          {socials.github && (
            <SocialIcon href={socials.github} label="GitHub">
              <Github size={18} />
            </SocialIcon>
          )}
          {socials.linkedin && (
            <SocialIcon href={socials.linkedin} label="LinkedIn">
              <Linkedin size={18} />
            </SocialIcon>
          )}
          <SocialIcon href={socials.email} label="Email">
            <Mail size={18} />
          </SocialIcon>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="block"
        >
          <ArrowDown size={22} />
        </motion.span>
      </motion.a>
    </section>
  );
}

function SocialIcon({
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
      className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/50 text-muted backdrop-blur transition-all hover:-translate-y-1 hover:border-foreground/30 hover:text-foreground"
    >
      {children}
    </a>
  );
}
