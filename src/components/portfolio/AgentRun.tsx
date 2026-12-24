import { useEffect, useRef, useState } from "react";
import type { LogLine } from "@/types";
import { cn } from "@/lib/utils";

const LINE_MS = 700;

type Attempt = "first" | "repeat";

interface AgentRunProps {
  /** Log of the week's first run. */
  first: LogLine[];
  /** Log of a second trigger in the same week, which the run lock stops. */
  repeat: LogLine[];
}

const clock = () => new Date().toLocaleTimeString("en-GB");

/**
 * Simulated Intel Digest run, shown as a log that prints line by line. It
 * starts by itself the first time it scrolls into view, so it reads as a
 * system at work and not as a list to tick off. Visitors can then trigger it
 * again and see the run lock stop it. With reduced motion, lines print at once.
 */
export function AgentRun({ first, repeat }: AgentRunProps) {
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  /** Print times of the visible lines; its length is the number shown. */
  const [times, setTimes] = useState<string[]>([]);
  // Only announce status after the visitor has used a button.
  const [used, setUsed] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  const script = attempt === "repeat" ? [...first, ...repeat] : first;
  const running = attempt !== null && times.length < script.length;

  useEffect(() => {
    if (!running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTimes((shown) => [...shown, ...script.slice(shown.length).map(clock)]);
      return;
    }
    const timer = window.setTimeout(() => setTimes((shown) => [...shown, clock()]), LINE_MS);
    return () => window.clearTimeout(timer);
  }, [running, times.length, script]);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setAttempt((current) => current ?? "first");
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerAgain = () => {
    if (running) return;
    setUsed(true);
    setTimes((shown) => shown.slice(0, first.length));
    setAttempt("repeat");
  };

  const newWeek = () => {
    setUsed(true);
    setTimes([]);
    setAttempt("first");
  };

  const status = running
    ? "Running"
    : attempt === "repeat"
      ? "Stopped, nothing sent"
      : attempt === "first"
        ? "Digest sent"
        : "Waiting";

  return (
    <div ref={panel} className="overflow-hidden rounded-md bg-log text-log-text [&_:focus-visible]:outline-log-source">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-log-border px-5 py-3.5 text-[15px]">
        <p className="font-semibold">
          Run log <span className="font-normal text-log-muted">(simulated)</span>
        </p>
        <p aria-live={used ? "polite" : "off"} className="text-log-muted">
          {status}
        </p>
      </div>

      <ol
        aria-label="Intel Digest run log"
        className="flex min-h-[29rem] flex-col gap-3 px-5 py-5 font-mono text-sm leading-normal sm:min-h-[19rem]"
      >
        {script.slice(0, times.length).map((line, i) => (
          <li
            key={i}
            className={cn(
              "log-line grid grid-cols-[4.75rem_1fr] gap-x-3 sm:grid-cols-[4.75rem_5.75rem_1fr]",
              i === first.length && "border-t border-dashed border-log-border pt-3"
            )}
          >
            <span className="text-log-muted">{times[i]}</span>
            <span className="text-log-source">{line.source}</span>
            <span className={cn("col-span-2 sm:col-span-1", line.stop && "font-medium text-log-stop")}>
              {line.message}
            </span>
          </li>
        ))}
        {running && (
          <li aria-hidden className="log-cursor h-[1.1em] w-[0.6em] bg-log-text" />
        )}
      </ol>

      <div className="flex flex-wrap gap-3 border-t border-log-border p-5">
        <button
          type="button"
          onClick={triggerAgain}
          aria-disabled={running}
          className="btn bg-log-text text-log hover:opacity-90 aria-disabled:cursor-default aria-disabled:opacity-60"
        >
          Try to send it twice
        </button>
        <button type="button" onClick={newWeek} className="btn border border-log-muted hover:border-log-text">
          Start a new week
        </button>
      </div>
    </div>
  );
}
