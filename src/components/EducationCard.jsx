import Badge from "./Badge";

export default function EducationCard({item}) {
    return (
        <article className="flex h-full flex-col rounded-xl border border-borderPrimary bg-white p-7 hover-shadow">
            <div className="flex items-center justify-between gap-3">
                <Badge iconSide={'left'} iconName={item.icon} iconSize={24} badgeDesign={'h-12 w-12 rounded-xl bg-primary-soft/70 text-primary'} />
                <Badge badgeName={item.score} iconSize={24} badgeDesign={'rounded-full bg-primary-tint px-3.5 py-1 text-sm font-bold text-primary-dark'} />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-subtle">{item.level}</p>
            <h3 className="mt-1.5 text-lg font-bold leading-snug text-textPrimary">{item.degree}</h3>
            <p className="mt-2 text-sm font-medium text-textSecondary">{item.institution}</p>
        </article>
    )
}