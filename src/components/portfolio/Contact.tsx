import { motion } from "motion/react";
import { Card } from "@/components/ui/Card";
import { Copy, Check } from "lucide-react";
import type { Contact as ContactType } from "@/types";
import { SectionHeader } from "./SectionHeader";
import { stagger, fadeUp, VIEWPORT } from "@/lib/motion";
import { useToast } from "@/components/ui/Toast";
import { getIcon } from "@/lib/icons";
import { useState } from "react";

interface ContactProps {
  contacts: ContactType[];
}

export function Contact({ contacts }: ContactProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (value: string, label: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(value).then(() => {
      setCopied(label);
      showToast(`${label} copied to clipboard!`, "success");
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <section id="contact" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Let's build something together."
          description="Have a project in mind, or just want to say hi? Reach out on any of these."
        />

        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {contacts.map((contact) => {
            const Icon = getIcon(contact.icon);
            const isEmail = contact.label === "Email";
            return (
              <motion.a
                key={contact.label}
                variants={fadeUp}
                href={contact.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                className="block"
              >
                <Card className="group relative flex flex-col items-center gap-2 py-6 text-center transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lift">
                  {isEmail && (
                    <button
                      onClick={(e) => handleCopy(contact.value, contact.label, e)}
                      title="Copy email to clipboard"
                      aria-label="Copy email"
                      className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      {copied === contact.label ? <Check size={14} className="text-success" /> : <Copy size={13} />}
                    </button>
                  )}
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
                    <Icon size={22} />
                  </span>
                  <div className="text-xs uppercase tracking-wide text-faint">{contact.label}</div>
                  <div className="font-semibold">{contact.value}</div>
                </Card>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
