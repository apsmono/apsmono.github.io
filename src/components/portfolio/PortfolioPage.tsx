import { useState, useCallback, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Hero } from "./Hero";
import { About } from "./About";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Contact } from "./Contact";
import { ReaderView } from "./ReaderView";
import { siteConfig } from "@/config/site";
import { showcase } from "@/config/showcase";

export function PortfolioPage() {
  const [reader, setReader] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  // The reader replaces the page, so start it at the top.
  const openReader = useCallback(() => {
    setReader(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const downloadPdf = useCallback(() => {
    openReader();
    // Wait for the reader layout to mount, then open the print dialog.
    requestAnimationFrame(() => setTimeout(() => window.print(), 120));
  }, [openReader]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (reader) {
    return <ReaderView onExit={() => setReader(false)} />;
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar
        items={[
          { label: "Work", href: "#projects" },
          { label: "Experience", href: "#background" },
          { label: "About", href: "#about" },
          { label: "Contact", href: "#contact" },
        ]}
      />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onEnterReader={openReader}
        onDownloadPdf={downloadPdf}
      />
      <main>
        <Hero
          name={siteConfig.name}
          headline={showcase.headline}
          intro={showcase.intro}
          email={siteConfig.email}
          location={siteConfig.location}
          availability={siteConfig.availability}
          photo={siteConfig.heroPhoto}
          fallbackPhoto={siteConfig.avatar}
        />
        <Projects projects={siteConfig.projects} agent={showcase.agent} featured={showcase.featured} />
        <Experience {...showcase.experience} onReadCv={openReader} />
        <About
          name={siteConfig.name}
          photo={siteConfig.aboutPhoto}
          fallbackPhoto={siteConfig.avatar}
          {...showcase.about}
        />
        <Contact email={siteConfig.email} contacts={siteConfig.contacts} />
      </main>
      <Footer
        onEnterReader={openReader}
        onDownloadPdf={downloadPdf}
        onOpenCommand={() => setCommandOpen(true)}
      />
    </div>
  );
}
