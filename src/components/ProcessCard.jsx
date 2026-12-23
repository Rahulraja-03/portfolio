import IconComponent from "./IconComponent";

export default function ProcessCard({icon, step, title, description}) {
    return (
        <article className="group h-full rounded-xl bg-white p-7 picto-soft-shadow transition-all hover:-translate-y-1">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary-soft/70 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <IconComponent iconName={icon} iconSize={26} />
            </div>
            <h3 className="mt-6 text-lg font-semibold text-textPrimary">
                {step}. {title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-textSoecondary">
                {description}
            </p>
        </article>
    )
}