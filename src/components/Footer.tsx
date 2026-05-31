import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 pb-10 pt-6 text-center">
      <p className="text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js,
        Tailwind &amp; Motion.
      </p>
      <a
        href="#top"
        className="mt-2 inline-block font-mono text-xs text-muted/70 transition-colors hover:text-accent"
      >
        ↑ back to top
      </a>
    </footer>
  );
}
