import { useEffect, useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  BookOpen,
  FileDown,
  Sun,
  Moon,
  Monitor,
  Github,
  Mail,
  ArrowRight,
  Sparkles,
  Layers,
  X,
} from "lucide-react";
import { useThemeContext } from "./ThemeProvider";
import { siteConfig } from "@/config/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  category: "Navigation" | "Projects" | "Actions" | "Links";
  label: string;
  description?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onEnterReader: () => void;
  onDownloadPdf: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onEnterReader,
  onDownloadPdf,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { setTheme } = useThemeContext();

  const navigateTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView();
    }
  };

  const items: CommandItem[] = useMemo(() => {
    const list: CommandItem[] = [
      {
        id: "nav-about",
        category: "Navigation",
        label: "About Me",
        description: "How I work and what I studied",
        icon: Sparkles,
        onSelect: () => navigateTo("#about"),
      },
      {
        id: "nav-background",
        category: "Navigation",
        label: "Experience & Background",
        description: "Primax AI and GetGoing work history",
        icon: Layers,
        onSelect: () => navigateTo("#background"),
      },
      {
        id: "nav-projects",
        category: "Navigation",
        label: "Projects",
        description: "Screenshots, a live agent run, and source code",
        icon: Search,
        onSelect: () => navigateTo("#projects"),
      },
      {
        id: "nav-skills",
        category: "Navigation",
        label: "Skills & Toolbox",
        description: "Languages, frameworks, and tools",
        icon: Sparkles,
        onSelect: () => navigateTo("#skills"),
      },
      {
        id: "nav-contact",
        category: "Navigation",
        label: "Contact",
        description: "Get in touch via email or socials",
        icon: Mail,
        onSelect: () => navigateTo("#contact"),
      },
      {
        id: "act-reader",
        category: "Actions",
        label: "Reader View",
        description: "Switch to distraction-free reading mode",
        icon: BookOpen,
        onSelect: () => {
          onClose();
          onEnterReader();
        },
      },
      {
        id: "act-pdf",
        category: "Actions",
        label: "Download Resume / PDF",
        description: "Print or export full CV",
        icon: FileDown,
        onSelect: () => {
          onClose();
          onDownloadPdf();
        },
      },
      {
        id: "act-theme-light",
        category: "Actions",
        label: "Set Theme: Light",
        icon: Sun,
        onSelect: () => {
          setTheme("light");
          onClose();
        },
      },
      {
        id: "act-theme-dark",
        category: "Actions",
        label: "Set Theme: Dark",
        icon: Moon,
        onSelect: () => {
          setTheme("dark");
          onClose();
        },
      },
      {
        id: "act-theme-system",
        category: "Actions",
        label: "Set Theme: System Default",
        icon: Monitor,
        onSelect: () => {
          setTheme("system");
          onClose();
        },
      },
      {
        id: "link-github",
        category: "Links",
        label: "GitHub Profile (@apsmono)",
        icon: Github,
        onSelect: () => {
          window.open("https://github.com/apsmono", "_blank");
          onClose();
        },
      },
      {
        id: "link-email",
        category: "Links",
        label: `Send Email (${siteConfig.email})`,
        icon: Mail,
        onSelect: () => {
          window.location.href = `mailto:${siteConfig.email}`;
          onClose();
        },
      },
    ];

    // Add projects
    siteConfig.projects.forEach((p) => {
      list.push({
        id: `proj-${p.name}`,
        category: "Projects",
        label: p.name,
        description: p.tags.join(" · "),
        icon: Layers,
        onSelect: () => {
          navigateTo("#projects");
        },
      });
    });

    return list;
  }, [onClose, onEnterReader, onDownloadPdf, setTheme]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % (filtered.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-lift"
          >
            <div className="flex items-center border-b border-border px-4 py-3.5">
              <Search size={18} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search commands"
                placeholder="Type a command, project, or section..."
                className="ml-3 flex-1 bg-transparent text-sm text-text placeholder-muted outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close"
                className="rounded-lg p-1 text-muted hover:bg-surface hover:text-text"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-sm text-muted">
                  No matching commands or projects found.
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, index) => {
                    const Icon = item.icon;
                    const active = index === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={item.onSelect}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                          active
                            ? "bg-accent text-on-accent"
                            : "text-text hover:bg-surface"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-8 w-8 items-center justify-center rounded-lg",
                              active
                                ? "bg-white/20 text-on-accent"
                                : "bg-surface text-accent"
                            )}
                          >
                            <Icon size={16} />
                          </span>
                          <div>
                            <div className="font-medium">{item.label}</div>
                            {item.description && (
                              <div
                                className={cn(
                                  "text-xs",
                                  active ? "text-on-accent/80" : "text-muted"
                                )}
                              >
                                {item.description}
                              </div>
                            )}
                          </div>
                        </div>
                        {active && <ArrowRight size={14} className="text-on-accent/80" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-border bg-surface/50 px-4 py-2 text-xs text-muted flex items-center justify-between">
              <span className="flex items-center gap-2">
                <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
                  ↑↓
                </kbd>{" "}
                to navigate
                <kbd className="ml-2 rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
                  ↵
                </kbd>{" "}
                to select
              </span>
              <span>
                <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
                  Esc
                </kbd>{" "}
                to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
