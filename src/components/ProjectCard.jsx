import IconComponent from "@/components/IconComponent";
import ProjectVisualPreview from "./ProjectVisualPreview";
import { CARD_BG_COLORS } from "@/data/projects";
import Button from "./Button";


export default function ProjectCard({ project, onSelect, idx }) {
  const visibleTech = project.technologies.slice(0, 4);
  const extraCount = project.technologies.length - visibleTech.length;
  const colorIndex = idx % CARD_BG_COLORS.length;
  const accentFrom = CARD_BG_COLORS[colorIndex].accentFrom;
  const accentTo = CARD_BG_COLORS[colorIndex].accentTo;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-borderPrimary bg-white hover-shadow">
      <ProjectVisualPreview project={project} accentFrom={accentFrom} accentTo={accentTo} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-subtle">{project.category}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-tint px-2.5 py-0.5 text-xs font-medium text-primary-dark">
            <IconComponent iconName="users" iconSize={12} />
            Team of {project.teamSize}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold leading-snug text-textPrimary">{project.title} </h3>
        <p className="mt-1 text-xs font-medium text-primary">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-textSecondary">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span key={tech} className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-navy-soft">
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-muted">
              +{extraCount}
            </span>
          )}
        </div>

        <div className="mt-5 pt-1">
          <Button btnType={'outline'} btnName={"Case Study"} btnDesign={'normalButton px-4 py-2.5 font-semibold'}
                  iconSide={"right"} iconName={"arrowRight"} iconSize={16} onConfirm={() => onSelect({...project, accentFrom, accentTo})} />                             
        </div>

      </div>
    </article>
  );
}
