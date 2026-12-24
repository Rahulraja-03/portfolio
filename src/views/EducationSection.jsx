import IconComponent from "@/components/IconComponent";
import ScrollReveal from "@/components/ScrollReveal";
import { EDUCATION } from "@/data/skills";

export default function EducationSection(){
    return(
            <section id="education" className="bg-white py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                  Academic Background
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl lg:text-[44px]">
                  Education
                </h2>
              </ScrollReveal>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {EDUCATION.map((edu, idx) => (
                  <ScrollReveal key={edu.id} delay={idx * 70}>
                    <article className="flex h-full flex-col rounded-xl border border-borderPrimary bg-white p-7 hover-shadow">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft/70 text-primary">
                          <IconComponent iconName={edu.icon} iconSize={24} />
                        </span>
                        <span className="rounded-full bg-primary-tint px-3.5 py-1 text-sm font-bold text-primary-dark">
                          {edu.score}
                        </span>
                      </div>
                      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-subtle">
                        {edu.level}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold leading-snug text-textPrimary">
                        {edu.degree}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-textSecondary">
                        {edu.institution}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
    )
}