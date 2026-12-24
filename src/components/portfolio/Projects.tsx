import type { ReactNode } from "react";
import type { FeaturedProject, LogLine, Project } from "@/types";
import { AgentRun } from "./AgentRun";
import { ImagePreview } from "./ImagePreview";

interface ProjectsProps {
  projects: Project[];
  agent: { name: string; summary: string; facts: string[]; firstRun: LogLine[]; repeatRun: LogLine[] };
  featured: FeaturedProject[];
}

/** Address as people read it: no scheme, no trailing slash. */
const displayUrl = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function ProjectRow({
  project,
  name,
  summary,
  facts,
  children,
}: {
  project?: Project;
  name: string;
  summary: string;
  facts: string[];
  children: ReactNode;
}) {
  // The visible text is the address itself, so visitors can read and copy it.
  const links = [
    { label: "Live site", href: project?.liveUrl },
    { label: "Source code", href: project?.sourceUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <article className="flex flex-wrap items-start gap-x-[clamp(1.5rem,4vw,3.5rem)] gap-y-6">
      <div className="min-w-0 flex-[3_1_26rem] max-sm:basis-full">{children}</div>
      <div className="flex min-w-0 flex-[2_1_20rem] flex-col gap-4 max-sm:basis-full">
        <h3 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          {name}
        </h3>
        <p className="text-pretty text-[17px] leading-relaxed text-muted">{summary}</p>
        <ul>
          {facts.map((fact) => (
            <li key={fact} className="border-t border-border py-3">
              {fact}
            </li>
          ))}
        </ul>
        {project && (
          <p className="font-mono text-[13px] leading-relaxed text-muted">{project.tags.join(", ")}</p>
        )}
        <dl className="flex flex-col">
          {links.map(({ label, href }) => (
            <div key={label} className="flex flex-wrap items-center gap-x-3">
              <dt className="w-28 shrink-0 text-[15px] text-muted">{label}</dt>
              <dd className="min-w-0">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${displayUrl(href)}, ${label.toLowerCase()} of ${name}`}
                  className="text-link break-all text-accent"
                >
                  {displayUrl(href)}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function Projects({ projects, agent, featured }: ProjectsProps) {
  const find = (name: string) => projects.find((project) => project.name === name);
  const shown = new Set([agent.name, ...featured.map((item) => item.name)]);
  const more = projects.filter((project) => !shown.has(project.name));

  return (
    <section id="projects" className="border-t border-border">
      <div className="wrap section-y flex flex-col gap-[clamp(3.5rem,7vw,6rem)]">
        <h2 className="heading">Selected work</h2>

        <ProjectRow project={find(agent.name)} name={agent.name} summary={agent.summary} facts={agent.facts}>
          <AgentRun first={agent.firstRun} repeat={agent.repeatRun} />
        </ProjectRow>

        {featured.map((item) => (
          <ProjectRow key={item.name} project={find(item.name)} {...item}>
            <ImagePreview name={item.name} image={item.image} alt={item.imageAlt} />
          </ProjectRow>
        ))}

        <div>
          <h3 className="mb-4 text-[22px] font-bold tracking-tight">More projects</h3>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {more.map((project) => (
              <li key={project.name}>
                <a
                  href={project.liveUrl ?? project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-4 text-[17px] font-semibold"
                >
                  <span className="underline-offset-4 group-hover:underline">{project.name}</span>
                  <span className="text-[15px] font-normal text-muted">
                    {project.tags.slice(0, 3).join(", ")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
