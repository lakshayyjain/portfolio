"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * A button/link that subtly leans toward the cursor — a trendy "magnetic" effect.
 * Render as an <a> by passing `href`, otherwise it's a <button>.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.4,
  target,
  rel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const common = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    style: { x: sx, y: sy },
    className,
    whileTap: { scale: 0.96 },
  } as const;

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} {...common}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button onClick={onClick} {...common}>
      {children}
    </motion.button>
  );
}
