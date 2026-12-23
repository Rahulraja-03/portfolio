"use client";

import { useEffect, useRef } from "react";
import IconComponent from "@/components/IconComponent";

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-textPrimary/65 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative px-6 py-7 text-white sm:px-8"
          style={{
            background: `linear-gradient(135deg, ${project.accentFrom} 0%, ${project.accentTo} 100%)`,
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <IconComponent iconName="close" iconSize={18} iconColor="#FFFFFF" />
          </button>

          <p className="text-xs font-semibold uppercase tracking-widest text-white/85">
            {project.company} &bull; {project.period}
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 pr-10 text-2xl font-bold leading-tight sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-white/90">
            {project.subtitle}
          </p>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-surface-light p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
                <IconComponent iconName="briefcase" iconSize={14} iconColor="#A53DFF" />
                Role
              </div>
              <p className="mt-1 text-sm font-semibold text-textPrimary">
                {project.role}
              </p>
            </div>
            <div className="rounded-xl bg-surface-light p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
                <IconComponent iconName="users" iconSize={14} iconColor="#A53DFF" />
                Team Size
              </div>
              <p className="mt-1 text-sm font-semibold text-textPrimary">
                {project.teamSize} members
              </p>
            </div>
            <div className="rounded-xl bg-surface-light p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
                <IconComponent iconName="layers" iconSize={14} iconColor="#A53DFF" />
                Category
              </div>
              <p className="mt-1 text-sm font-semibold text-textPrimary">
                {project.category}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-subtle">
              Overview
            </h4>
            <p className="mt-2 text-base leading-relaxed text-textSoecondary">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-subtle">
              Key Contributions
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-soft sm:text-[15px]"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                    <IconComponent
                      iconName="check"
                      iconSize={12}
                      iconColor="#8431CC"
                    />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-subtle">
              Technologies Used
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-primary-soft bg-primary-tint px-3 py-1.5 text-xs font-semibold text-primary-dark"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end border-t border-borderPrimary pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md bg-[#A53DFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
