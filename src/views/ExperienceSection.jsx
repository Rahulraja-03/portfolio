"use client"
import ExperienceCard from "@/components/ExperienceCard";
import ScrollReveal from "@/components/ScrollReveal";
import { EXPERIENCE } from "@/data/experience";

export default function ExperienceSection() {
    return (
        <section id="experience" className="bg-surface-light py-10 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <ScrollReveal className="mx-auto max-w-2xl text-center">
                    <p className="title">Career Journey</p>
                    <h2 className="mt-2 subtitle">Experience</h2>
                    <p className="mt-4 content">
                        3 years of hands-on full stack delivery across product teams,
                        building reliable APIs, data systems, and modern web interfaces.
                    </p>
                </ScrollReveal>

                <div className="mt-10 lg:mt-14 space-y-8">
                    {EXPERIENCE.map((job, idx) => (
                        <ScrollReveal key={job.id} delay={idx * 90}>
                            <ExperienceCard isCurrent={job.isCurrent} company={job.company} role={job.role} 
                            projectTitles={job.projectTitles} highlights={job.highlights} summary={job.summary} period={job.period}/>
                           
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}