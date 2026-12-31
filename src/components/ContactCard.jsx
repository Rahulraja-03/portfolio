import Badge from "./Badge";
import Button from "./Button";

export default function ContactCard({ iconName, title, content, btnIconName, btnAriaLabel, onConfirm }) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-transparent bg-surface-light p-4 transition-all hover:border-borderPrimary hover:bg-white hover:shadow-md">
            <div className="flex min-w-0 flex-1 items-center gap-4">
                <Badge iconSide={'left'} iconName={iconName} iconSize={22} badgeDesign={'h-12 w-12 rounded-lg bg-primary-soft text-primary transition-colors'} />
                <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">{title}</p>
                    <p className="truncate text-sm font-semibold text-textPrimary sm:text-[15px]">{content}</p>
                </div>
            </div>
            <Button btnType={'custom'} radius="rounded-lg" iconSide={'left'} iconName={btnIconName} iconSize={16}
                aria-label={btnAriaLabel || title} title={btnAriaLabel || title}
                btnDesign={'h-9 w-9 border border-borderPrimary bg-white text-textSecondary transition-colors hover:border-primary hover:text-primary zoomButton'}
                onConfirm={onConfirm} />
        </div>
    )
}