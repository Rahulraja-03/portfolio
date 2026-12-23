export default function Process() {
    return (
        <section id="process"
            className="bg-surface pb-20 pt-36 -mt-16 lg:-mt-20 lg:pb-28 lg:pt-44"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Left description */}
                    <ScrollReveal className="lg:col-span-5">
                        <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
                            Core Capabilities
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl lg:text-[44px]">
                            {PROCESS_SECTION.heading}
                        </h2>
                        <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                            {PROCESS_SECTION.paragraphs.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </ScrollReveal>

                    {/* Right staggered 2x2 cards */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                        {PROCESS_SECTION.steps.map((item, idx) => (
                            <ScrollReveal
                                key={item.title}
                                delay={idx * 70}
                                className={idx % 2 === 1 ? "sm:mt-8" : ""}
                            >
                                <article className="group h-full rounded-xl bg-white p-7 picto-soft-shadow transition-all hover:-translate-y-1">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary-soft/70 text-[#A53DFF] transition-colors group-hover:bg-[#A53DFF] group-hover:text-white">
                                        <IconComponent iconName={item.icon} iconSize={26} />
                                    </div>
                                    <h3 className="mt-6 text-lg font-semibold text-textPrimary">
                                        {item.step}. {item.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-textSoecondary">
                                        {item.description}
                                    </p>
                                </article>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}