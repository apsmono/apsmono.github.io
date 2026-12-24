import { BookOpen, Command, FileDown } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface FooterProps {
  onEnterReader: () => void;
  onDownloadPdf: () => void;
  onOpenCommand: () => void;
}

export function Footer({ onEnterReader, onDownloadPdf, onOpenCommand }: FooterProps) {
  const tools = [
    { label: "Reader view", Icon: BookOpen, onClick: onEnterReader },
    { label: "Download PDF", Icon: FileDown, onClick: onDownloadPdf },
    { label: "Search (Ctrl or ⌘ K)", Icon: Command, onClick: onOpenCommand },
  ];

  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border py-6 text-[15px] text-muted">
      <p>© {new Date().getFullYear()} Arif Eko Pramono</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {tools.map(({ label, Icon, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="inline-flex min-h-11 items-center gap-2 hover:text-text"
          >
            <Icon size={16} aria-hidden /> {label}
          </button>
        ))}
        <ThemeToggle />
      </div>
    </footer>
  );
}
