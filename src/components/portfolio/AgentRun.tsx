import { useEffect, useState } from "react";
import type { RunStep } from "@/types";
import { cn } from "@/lib/utils";

const STEP_MS = 600;

/**
 * Simulated Intel Digest run. Visitors can run the agent, then try to run it
 * again in the same week and see the run lock turn it away, as the real one
 * does. With reduced motion the run finishes at once.
 */
export function AgentRun({ steps }: { steps: RunStep[] }) {
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const finished = done === steps.length;

  useEffect(() => {
    if (!running) return;
    if (finished) {
      setRunning(false);
      return;
    }
    const timer = window.setTimeout(() => setDone((n) => n + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, done, finished]);

  const run = () => {
    if (running) return;
    if (finished) setBlocked(true);
    else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setDone(steps.length);
    else setRunning(true);
  };

  const nextWeek = () => {
    setRunning(false);
    setDone(0);
    setBlocked(false);
  };

  const message = blocked
    ? "Nothing sent. This week already has a run, so the lock turned the second one away."
    : finished
      ? "Digest sent. Now try to send it twice."
      : running
        ? "Running this week's digest."
        : "Ready for this week. Run it, then try to make it send twice.";

  return (
    <div className="flex flex-col gap-5 rounded-md bg-tint p-[clamp(1.25rem,3vw,2.25rem)]">
      <p className="text-[15px] text-muted">Simulated run</p>
      <ol className="flex flex-col gap-2">
        {steps.map((step, i) => {
          const complete = i < done;
          return (
            <li
              key={step.name}
              className="flex items-center gap-3.5 rounded-md border border-border bg-card px-4 py-3"
            >
              <span
                aria-hidden
                className={cn(
                  "h-3.5 w-3.5 shrink-0 border-2 border-accent transition-colors",
                  complete && "bg-accent",
                  blocked && step.name === "Run lock" && "ring-4 ring-accent/30"
                )}
              />
              <span className="flex-1 whitespace-nowrap text-[17px] font-semibold">
                {step.name}
                {complete && <span className="sr-only"> (complete)</span>}
              </span>
              <span className="text-right text-[15px] leading-snug text-muted">{step.note}</span>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="min-h-12 leading-normal">
        {message}
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={run}
          aria-disabled={running}
          className="btn bg-accent text-on-accent hover:opacity-90 aria-disabled:opacity-60"
        >
          {finished ? "Run it again" : running ? "Running" : "Run the agent"}
        </button>
        <button type="button" onClick={nextWeek} className="btn border border-text hover:bg-card">
          Next week
        </button>
      </div>
    </div>
  );
}
