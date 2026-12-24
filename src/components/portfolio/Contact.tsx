import type { Contact as ContactType } from "@/types";
import { useToast } from "@/components/ui/Toast";

export function Contact({ email, contacts }: { email: string; contacts: ContactType[] }) {
  const { showToast } = useToast();

  const copyEmail = () => {
    navigator.clipboard.writeText(email).then(
      () => showToast("Email address copied"),
      () => showToast("Couldn't copy. Select the address instead.", "info")
    );
  };

  return (
    <section id="contact" className="border-t border-border">
      <div className="wrap section-y flex flex-col items-start gap-7">
        <h2 className="heading">Let's build something together.</h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-11 items-center text-[clamp(1.375rem,3vw,2.25rem)] font-semibold tracking-tight text-accent underline decoration-2 underline-offset-8"
          >
            {email}
          </a>
          <button type="button" onClick={copyEmail} className="text-link">
            Copy address
          </button>
        </div>
        <ul className="flex flex-wrap gap-x-7">
          {contacts
            .filter((contact) => contact.label !== "Email")
            .map((contact) => (
              <li key={contact.label}>
                <a href={contact.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  {contact.label}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
