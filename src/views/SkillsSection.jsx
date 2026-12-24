'use client'

import Badge from "@/components/Badge"
import Button from "@/components/Button"
import IconComponent from "@/components/IconComponent"
import ScrollReveal from "@/components/ScrollReveal"
import SkillsCard from "@/components/SkillsCard"
import { ADDITIONAL_TECHNOLOGIES, SKILL_GROUPS } from "@/data/skills"
import { goPage } from "@/utils/sharedService"

export default function SkillsSection() {
    return (
        <section id="skills" className="bg-surface py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                    {/* Left sticky intro column */}
                    <ScrollReveal className="lg:sticky lg:top-28 lg:col-span-5">
                        <p className="title">Technical Stack</p>
                        <h2 className="mt-2 subtitle">Skills &amp; Tools</h2>
                        <p className="mt-5 content">
                            Technologies I work with regularly to build responsive
                            front-end applications, secure .NET backends, scalable
                            databases, and real-time cloud integrations.
                        </p>

                        <div className="mt-7 rounded-xl border border-borderPrimary bg-white p-5">
                            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
                                Also used in summary &amp; projects
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">

                                {ADDITIONAL_TECHNOLOGIES.map((tech) => (
                                    <Badge key={tech} badgeName={tech} badgeDesign={'bg-primary-tint px-2.5 py-1 text-xs font-medium text-primary-dark rounded-md'} />
                                ))}
                            </div>
                        </div>

                        <div className="mt-8">
                            <Button btnName="Say Hello!" btnDesign={'normalButton px-6 py-3 font-semibold'} onConfirm={() => goPage("contact")} />
                        </div>
                    </ScrollReveal>

                    {/* Right elevated stack cards with purple hover accent bar */}
                    <div className="space-y-4 lg:col-span-7">
                        {SKILL_GROUPS.map((group, idx) => (
                            <ScrollReveal key={group.category} delay={idx * 50}>
                                <SkillsCard group={group} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}