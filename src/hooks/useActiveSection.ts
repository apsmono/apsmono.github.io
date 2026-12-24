import { useEffect, useState } from "react";

/**
 * Tracks which section (by element id) currently dominates the viewport,
 * for active-link highlighting in the navbar. Returns null when none do
 * (e.g. while the hero is on screen).
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const [atEnd, setAtEnd] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = key
      .split(",")
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // Track the latest ratio per section; the most visible one wins.
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }
        setActive(best);
      },
      // Bias toward the section occupying the upper-middle of the viewport.
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75] }
    );

    sections.forEach((el) => observer.observe(el));

    // A short last section can't reach the band above, so select it at the
    // very bottom of the page.
    const last = sections[sections.length - 1].id;
    const onScroll = () => {
      const { scrollHeight } = document.documentElement;
      setAtEnd(window.innerHeight + window.scrollY >= scrollHeight - 2 ? last : null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);

  return atEnd ?? active;
}
