"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import Button from "@/components/Button";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="title">Selected Work</p>
          <h2 className="mt-2 subtitle">Portfolio</h2>
          <p className="mt-4 content">
            A collection of production applications delivered across Tangent
            Cloud and Sigma4Solutions — spanning telehealth, e-commerce,
            healthcare, analytics, and workflow automation.
          </p>
        </div>

        <div className="mt-5 lg:mt-10 flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Filter projects by role">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = category === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === category).length;
            return (
              <Button key={category} aria-selected={isActive} btnType={isActive ? 'primary' : 'outline-btn'} radius="rounded-full"
                btnName={category} btnDesign={'normalButton w-36 lg:w-auto px-5 py-2'} count={count}
                countDesign={`${isActive ? "bg-white/20 text-white" : "bg-surface text-muted"}`}
                onConfirm={() => setActiveCategory(category)} />
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              idx={idx}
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
