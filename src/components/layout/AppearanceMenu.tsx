import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { Sun, Moon, Monitor, ChevronDown } from "lucide-react";
import { useThemeContext } from "./ThemeProvider";
import type { Theme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const modes: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

/** Pointer position for the theme wipe; keyboard activation (detail 0) → none. */
const wipeOrigin = (e: ReactMouseEvent) =>
  e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY };

export function AppearanceMenu() {
  const { theme, setTheme } = useThemeContext();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeMode = modes.find((m) => m.value === theme) ?? modes[2];
  const ActiveIcon = activeMode.Icon;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Theme settings"
        className="group springy inline-flex items-center rounded-full border border-border bg-card/70 px-2.5 py-1.5 text-sm text-muted shadow-sm backdrop-blur-sm hover:text-text"
      >
        <ActiveIcon size={15} className="shrink-0 text-accent" />
        <span
          className={cn(
            "overflow-hidden whitespace-nowrap transition-all duration-300",
            open
              ? "ml-1.5 max-w-[6rem] opacity-100"
              : "max-w-0 opacity-0 group-hover:ml-1.5 group-hover:max-w-[6rem] group-hover:opacity-100"
          )}
        >
          {activeMode.label}
        </span>
        <ChevronDown
          size={14}
          className={cn(
            "shrink-0 transition-all duration-300",
            open
              ? "ml-1 max-w-[1rem] rotate-180 opacity-100"
              : "max-w-0 opacity-0 group-hover:ml-1 group-hover:max-w-[1rem] group-hover:opacity-100"
          )}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-48 rounded-2xl border border-border bg-card p-2 shadow-lift"
        >
          <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-faint">
            Theme Mode
          </div>
          <div className="flex flex-col gap-1">
            {modes.map(({ value, label, Icon }) => (
              <button
                key={value}
                onClick={(e) => {
                  setTheme(value, wipeOrigin(e));
                  setOpen(false);
                }}
                role="menuitemradio"
                aria-checked={theme === value}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors",
                  theme === value
                    ? "bg-accent text-on-accent"
                    : "text-muted hover:bg-surface/80 hover:text-text"
                )}
              >
                <Icon size={14} />
                <span className="flex-1">{label}</span>
                {theme === value && <span className="h-1.5 w-1.5 rounded-full bg-on-accent" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
