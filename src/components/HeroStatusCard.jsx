export default function HeroStatusCard({label, value}) {
    return (
        <div className="rounded-lg bg-primary-soft/55 px-3 py-4 text-center backdrop-blur-sm sm:px-5 sm:py-5">
            <p className="text-2xl font-bold text-textPrimary sm:text-3xl">
                {value}
            </p>
            <p className="mt-1 text-xs font-medium text-textSoecondary sm:text-sm">
                {label}
            </p>
        </div>
    )
}