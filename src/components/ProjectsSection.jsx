"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl lg:text-[44px]">
            Portfolio
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A collection of production applications delivered across Tangent
            Cloud and Sigma4Solutions — spanning telehealth, e-commerce,
            healthcare, analytics, and workflow automation.
          </p>
        </div>

        {/* Category filter tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter projects by role"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#A53DFF] text-white shadow-md shadow-[#A53DFF]/25"
                    : "border border-borderPrimary bg-white text-textSoecondary hover:border-[#A53DFF] hover:text-[#A53DFF]"
                }`}
              >
                {category}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-surface text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
