"use client";

import Image from "next/image";
import { useState } from "react";

const filters = ["All", "Healthcare", "Software", "DevOps"] as const;
type Filter = (typeof filters)[number];

const projects: Array<{
  number: string;
  name: string;
  category: string;
  status: string;
  tools: string;
}> = [
  { number: "01", name: "Nivexia Integrated Healthcare", category: "Healthcare", status: "◆ In development", tools: "Founder & CEO" },
  { number: "02", name: "The Litre Kitchen", category: "Software", status: "◆ Software project", tools: "Docker · PostgreSQL · Node.js" },
  { number: "03", name: "Personal Portfolio", category: "Web & DevOps", status: "◆ Live", tools: "Next.js · Docker · Vercel" },
  { number: "04", name: "Healthcare Enterprise OS", category: "Healthcare systems", status: "◆ Ongoing concept", tools: "Design & planning" },
  { number: "05", name: "Linux & Containerisation Practice", category: "DevOps", status: "◆ Learning project", tools: "Docker · Compose · Linux" },
];

function ProjectCard({ project, featured, revealClass }: {
  project: (typeof projects)[number];
  featured?: boolean;
  revealClass: string;
}) {
  const cardContent = (
    <>
      <div className={`card-content ${revealClass}`}>
        <span className={`block text-xs font-semibold uppercase tracking-[.12em] ${featured ? "text-teal" : "text-royal"}`}>
          {featured ? "FOUNDER & CEO · IN DEVELOPMENT" : project.number === "02" ? "SOFTWARE PROJECT" : "ONGOING CONCEPT"}
        </span>
        <div className="mt-8">
          {featured && (
            <div className="mb-5 w-fit bg-white px-2 py-1">
              <Image alt="Nivexia Integrated Healthcare Ltd." height={42} src="/assets/nivexia-healthcare-logo.svg" unoptimized width={166} />
            </div>
          )}
          <h3 className={`mb-[10px] font-heading font-bold ${featured ? "text-[30px]" : "text-[22px]"}`}>{featured ? "Nivexia Integrated Healthcare Ltd." : project.name}</h3>
          <p className={`m-0 text-[15px] leading-[1.5] ${featured ? "text-slate-300" : "text-slate-600"}`}>
            {featured && "A connected approach to care across a person’s health journey, from HomeCare and diagnostics to telemedicine. Current focus: service planning, operational design and MVP development."}
            {project.name === "The Litre Kitchen" && "Online ordering for Nigerian soups and stews, with order creation separated from payment confirmation so payments fail safely."}
            {project.name === "Healthcare Enterprise OS" && "One structured environment for clinical governance, quality, risk and document control."}
          </p>
        </div>
      </div>
      <span className="go" aria-hidden="true">↗</span>
    </>
  );

  const cardClass = `card${featured ? " dark" : ""} ${featured ? "bg-graphite text-white" : "border-[1.5px] border-graphite bg-white text-graphite"} flex min-h-[340px] flex-col justify-between p-[30px]`;
  return project.number === "01" ? (
    <a aria-label="Nivexia Integrated Healthcare Ltd." className={cardClass} href="https://www.nivexiahealth.com" rel="noreferrer" target="_blank">{cardContent}</a>
  ) : (
    <article className={cardClass}>{cardContent}</article>
  );
}

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => {
      if (activeFilter === "Healthcare") return project.category === "Healthcare" || project.category === "Healthcare systems";
      if (activeFilter === "Software") return project.category === "Software";
      return project.category === "DevOps" || project.category === "Web & DevOps";
    });

  return (
    <>
      <div className="work-grid">
        <ProjectCard featured project={projects[0]} revealClass="rv" />
        <ProjectCard project={projects[1]} revealClass="rv rv2" />
        <ProjectCard project={projects[3]} revealClass="rv rv3" />
      </div>

      <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h3 className="font-heading text-2xl font-bold">Project index</h3>
        <div aria-label="Filter by category" className="flex flex-wrap gap-[10px]" role="group">
          {filters.map((filter) => (
            <button aria-pressed={activeFilter === filter} className="project-filter" key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>
          ))}
        </div>
      </div>

      <div className="project-table-head" aria-hidden="true">
        <span>NO.</span><span>PROJECT</span><span>CATEGORY</span><span>STATUS</span><span>TOOLS</span><span />
      </div>
      {visibleProjects.map((project) => {
        const row = <><span className="text-slate-500">{project.number}</span><b className="font-heading text-lg font-bold">{project.name}</b><span>{project.category}</span><span className="font-semibold">{project.status}</span><span className="text-slate-500">{project.tools}</span><span className="arr">→</span></>;
        const className = "project-row row";
        return project.number === "01" ? (
          <a aria-label={project.name} className={className} href="https://www.nivexiahealth.com" key={project.number} rel="noreferrer" target="_blank">{row}</a>
        ) : (
          <div className={className} key={project.number}>{row}</div>
        );
      })}
      <div className="mt-0 border-t border-slate-300 pt-5 text-sm text-slate-500">Showing {visibleProjects.length} of {projects.length} projects</div>
    </>
  );
}
