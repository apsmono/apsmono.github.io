import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Lockup } from "./Lockup";

interface NavItem {
  label: string;
  href: string;
}

/** Sticky on desktop; on phones the links wrap under the logo and scroll away. */
export function Navbar({ items }: { items: NavItem[] }) {
  const active = useActiveSection(items.map((item) => item.href.slice(1)));

  return (
    <header className="z-40 bg-bg md:sticky md:top-0">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-3">
        <a href="#top" className="flex min-h-11 items-center">
          <Lockup className="h-7 w-auto" alt="apsmono, back to top" />
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-7">
          {items.map((item) => {
            const current = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? "location" : undefined}
                className="inline-flex min-h-11 items-center font-medium"
              >
                <span className={cn("nav-link", current && "is-active")}>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
