import IconComponent from "@/components/IconComponent";

const VISUAL_ICON_MAP = {
  video: "video",
  commerce: "shoppingBag",
  qr: "qrCode",
  healthcare: "heartPulse",
  events: "calendar",
  analytics: "barChart",
  sheets: "table",
  adminCommerce: "shield",
};

function ProjectVisualPreview({ project }) {
  const iconName = VISUAL_ICON_MAP[project.visualType] || "layers";

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden p-5 sm:h-48"
      style={{
        background: `linear-gradient(135deg, ${project.accentFrom} 0%, ${project.accentTo} 100%)`,
      }}
      aria-hidden="true"
    >
      {/* Subtle geometric backdrop shapes */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/10" />

      {/* Minimalist product window mockup tailored to each domain */}
      <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-white/25 bg-white/15 p-3.5 text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/80" />
            <span className="h-2 w-2 rounded-full bg-white/50" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/95">
            {project.company}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/20 ring-1 ring-white/25">
            <IconComponent iconName={iconName} iconSize={22} iconColor="#FFFFFF" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {project.shortTitle}
            </p>
            <p className="truncate text-[11px] text-white/80">{project.role}</p>
          </div>
        </div>

        {/* Clean domain-specific visual rhythm bars */}
        {project.visualType === "analytics" ? (
          <div className="mt-3 flex h-7 items-end gap-1.5 rounded-lg bg-white/10 px-2.5 pb-1.5 pt-2">
            {[40, 68, 52, 86, 62, 95, 76].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm bg-white/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        ) : project.visualType === "video" ? (
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <div className="flex h-7 items-center justify-center rounded-md bg-white/20">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              <span className="ml-1.5 h-1.5 w-8 rounded-full bg-white/65" />
            </div>
            <div className="flex h-7 items-center justify-center rounded-md bg-white/15">
              <span className="h-1.5 w-10 rounded-full bg-white/50" />
            </div>
          </div>
        ) : project.visualType === "sheets" ? (
          <div className="mt-3 grid grid-cols-3 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-sm ${
                  i < 3 ? "bg-white/45" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="mt-3 space-y-1.5">
            <div className="flex gap-1.5">
              <span className="h-2 w-14 rounded-full bg-white/65" />
              <span className="h-2 w-8 rounded-full bg-white/35" />
            </div>
            <div className="flex gap-1.5">
              <span className="h-2 flex-1 rounded-full bg-white/25" />
              <span className="h-2 w-10 rounded-full bg-white/50" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onSelect }) {
  const visibleTech = project.technologies.slice(0, 4);
  const extraCount = project.technologies.length - visibleTech.length;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-borderPrimary bg-white picto-hover-shadow">
      <ProjectVisualPreview project={project} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-subtle">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-tint px-2.5 py-0.5 text-xs font-medium text-primary-dark">
            <IconComponent iconName="users" iconSize={12} iconColor="#8431CC" />
            Team of {project.teamSize}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold leading-snug text-textPrimary">
          {project.title}
        </h3>

        <p className="mt-1 text-xs font-medium text-[#A53DFF]">
          {project.subtitle}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-textSoecondary">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-navy-soft"
            >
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
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 rounded-md border border-borderPrimary bg-white px-4 py-2.5 text-sm font-semibold text-textPrimary transition-colors hover:border-[#A53DFF] hover:bg-primary-tint hover:text-primary-dark"
          >
            Case Study
            <IconComponent
              iconName="arrowRight"
              iconSize={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
