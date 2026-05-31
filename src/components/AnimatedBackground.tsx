"use client";

import { motion, useScroll, useTransform } from "motion/react";

/**
 * Fixed, full-screen animated backdrop:
 *  - three slow-moving colored blobs
 *  - a faint grid that fades toward the top
 *  - a slight parallax drift tied to scroll
 */
export function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-background" />

      {/* grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* blobs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-accent/25 blur-[120px] animate-blob"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/3 -right-40 h-[38rem] w-[38rem] rounded-full bg-accent-2/20 blur-[120px] animate-blob [animation-delay:-6s]"
      />
      <div className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-accent-3/15 blur-[120px] animate-blob [animation-delay:-12s]" />

      {/* vignette so content stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,var(--background)_100%)]" />
    </div>
  );
}
