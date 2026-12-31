import { PROFILE } from "@/data/profile";

export default function BrandButton({ color = "text-textPrimary", onConfirm }) {
    return (
        <button type="button" className="flex items-center gap-3 cursor-pointer normalButton" onClick={onConfirm}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-bold text-white transition-colors hover:bg-primary-dark">
                {PROFILE.brandInitial}
            </span>
            <span className={`text-xl font-bold tracking-tight sm:text-2xl ${color}`}>
                {PROFILE.shortName}
            </span>
        </button>
    )
}