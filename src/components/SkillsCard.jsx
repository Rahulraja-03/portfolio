import Badge from "./Badge";

export default function SkillsCard({group}) {
    return (
        <article className="group relative overflow-hidden rounded-xl border border-borderPrimary/60 bg-white p-6 soft-shadow transition-all hover:border-primary-soft">
            <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-1.5 bg-transparent transition-colors group-hover:bg-primary"/>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                    <Badge iconSide={"left"} iconName={group.icon} iconSize={20} badgeDesign={'h-11 w-11 rounded-lg bg-primary-tint text-primary transition-colors group-hover:bg-primary group-hover:text-white'}/>
                                         
                    <div>
                        <h3 className="text-lg font-semibold text-textPrimary">{group.category}</h3>
                        <p className="mt-1 text-sm text-muted">{group.description}</p>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 sm:pl-15">
                {group.items.map((skill) => (
                    <Badge key={skill} badgeName={skill} badgeDesign={'rounded-lg border border-borderPrimary bg-surface-light px-3.5 py-1.5 text-sm font-medium text-textPrimary transition-colors group-hover:border-primary-soft group-hover:bg-primary-tint/50'}/>  
                ))}
            </div>
        </article>
    )
}