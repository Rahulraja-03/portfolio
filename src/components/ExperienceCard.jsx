import { goPage } from "@/utils/sharedService";
import Button from "./Button";
import IconComponent from "./IconComponent";

export default function ExperienceCard(
    {isCurrent, company, role, projectTitles, highlights, summary, period}
) {
    return (
        <article className="relative overflow-hidden rounded-2xl border border-borderPrimary bg-white soft-shadow p-6 sm:p-8 lg:p-10">
            <span aria-hidden="true"
                className={`absolute bottom-0 left-0 top-0 w-1.5 ${isCurrent ? "bg-primary" : "bg-primary-soft"}`}/>

            <div className="flex flex-col gap-4 border-b border-surface pb-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                    <Button btnType={'iconBtn'} btnDesign={'h-12 w-12'} iconSide={"left"} iconName={"building"} iconSize={22} onConfirm={() => { }} />
                                                        
                    {/* <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary">
                        <IconComponent iconName="building" iconSize={22} />
                    </span> */}
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-xl font-bold text-textPrimary sm:text-2xl">{company}</h3>
                            {isCurrent && (
                                <span className="rounded-full bg-primary-soft px-3 py-0.5 text-xs font-semibold text-primary-dark">
                                    Current
                                </span>
                            )}
                        </div>
                        <p className="mt-1 text-base font-medium text-primary">{role}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-surface-light px-4 py-2 text-sm font-semibold text-navy-soft md:shrink-0">
                    <IconComponent iconName="calendar" iconSize={16} className="text-primary"/>
                    {period}
                </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-textSecondary">{summary}</p>

            <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {highlights?.map((highlight) => (
                    <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-soft"
                    >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-tint">
                            <IconComponent
                                iconName="check"
                                iconSize={12}
                                iconColor="#A53DFF"
                            />
                        </span>
                        <span>{highlight}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-surface pt-5">
                <div className="flex flex-wrap gap-2">
                    {projectTitles?.map((title) => (
                        <span
                            key={title}
                            className="rounded-md bg-surface px-2.5 py-1 text-xs font-semibold text-textPrimary"
                        >
                            {title}
                        </span>
                    ))}
                </div>
                {/* <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                    View projects
                    <IconComponent iconName="arrowRight" iconSize={15} />
                </a> */}
                <Button btnType={'textBtn'} btnName={'View projects'} btnDesign={'normalButton'} iconSide={"right"} 
                iconName={"arrowRight"} iconSize={15} onConfirm={() => goPage('projects')} />
            </div>
        </article>
    );
}