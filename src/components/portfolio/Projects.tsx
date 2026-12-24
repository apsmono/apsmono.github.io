import type { ReactNode } from "react";
import type { FeaturedProject, Project, RunStep } from "@/types";
import { AgentRun } from "./AgentRun";

interface ProjectsProps {
  projects: Project[];
  agent: { name: string; summary: string; facts: string[]; steps: RunStep[] };
  featured: FeaturedProject[];
}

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
  const links = [
    { label: "Live demo", href: project?.liveUrl },
    { label: "View source", href: project?.sourceUrl },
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
        <div className="flex flex-wrap gap-x-6">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${name}`}
              className="text-link text-accent"
            >
              {label}
            </a>
          ))}
        </div>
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
          <AgentRun steps={agent.steps} />
        </ProjectRow>

        {featured.map((item) => (
          <ProjectRow key={item.name} project={find(item.name)} {...item}>
            <img
              src={`${item.image}-1200.webp`}
              srcSet={`${item.image}-640.webp 640w, ${item.image}-1200.webp 1200w`}
              sizes="(min-width: 1024px) 640px, 92vw"
              alt={item.imageAlt}
              width={1200}
              height={750}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-md border border-border object-cover object-left-top"
            />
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
