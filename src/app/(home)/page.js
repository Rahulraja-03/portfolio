import {
  CTA_BANNER,
  PROCESS_SECTION,
  PROFILE,
} from "@/data/profile";
import {
  ADDITIONAL_TECHNOLOGIES,
  EDUCATION,
  SKILL_GROUPS,
} from "@/data/skills";
import Navbar from "@/views/Navbar";
import Footer from "@/views/Footer";
import IconComponent from "@/components/IconComponent";
import ProjectsSection from "@/views/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import ScrollReveal from "@/components/ScrollReveal";
import Home from "@/views/Home";
import About from "@/views/About";
import Process from "@/views/Process";
import Experience from "@/views/ExperienceSection";

export default function Page() {
  return (
    <>
      <div className="flex min-h-screen flex-col bg-white">
        <main id="main-content" className="flex-1">
          <Navbar />
          <Home />
          <About />
          <Process />
          <Experience />
          <ProjectsSection />

          {/* ======================== DARK NAVY CTA BAND ======================== */}
          <section className="bg-textPrimary py-20 text-center text-white lg:py-24">
            <ScrollReveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                {CTA_BANNER.heading}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-textTertiary">
                {CTA_BANNER.description}
              </p>
              <div className="mt-8">
                <a
                  href={CTA_BANNER.buttonHref}
                  className="inline-flex items-center gap-2.5 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark sm:text-base"
                >
                  {CTA_BANNER.buttonLabel}
                  <IconComponent
                    iconName="arrowRight"
                    iconSize={18}
                    iconColor="#FFFFFF"
                  />
                </a>
              </div>
            </ScrollReveal>
          </section>

          {/* ======================== SKILLS ("What I Do" split layout) ======================== */}
          <section id="skills" className="bg-surface py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                {/* Left sticky intro column */}
                <ScrollReveal className="lg:sticky lg:top-28 lg:col-span-5">
                  <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                    Technical Stack
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl lg:text-[44px]">
                    Skills &amp; Tools
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted">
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
                        <span
                          key={tech}
                          className="rounded-md bg-primary-tint px-2.5 py-1 text-xs font-medium text-primary-dark"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                    >
                      Say Hello!
                    </a>
                  </div>
                </ScrollReveal>

                {/* Right elevated stack cards with purple hover accent bar */}
                <div className="space-y-4 lg:col-span-7">
                  {SKILL_GROUPS.map((group, idx) => (
                    <ScrollReveal key={group.category} delay={idx * 50}>
                      <article className="group relative overflow-hidden rounded-xl border border-borderPrimary/60 bg-white p-6 soft-shadow transition-all hover:border-primary-soft">
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 top-0 w-1.5 bg-transparent transition-colors group-hover:bg-primary"
                        />
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                              <IconComponent iconName={group.icon} iconSize={20} />
                            </span>
                            <div>
                              <h3 className="text-lg font-semibold text-textPrimary">
                                {group.category}
                              </h3>
                              <p className="mt-1 text-sm text-muted">
                                {group.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2 sm:pl-15">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-borderPrimary bg-surface-light px-3.5 py-1.5 text-sm font-medium text-textPrimary transition-colors group-hover:border-primary-soft group-hover:bg-primary-tint/50"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ======================== EDUCATION ======================== */}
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
                      <p className="mt-2 text-sm font-medium text-textSoecondary">
                        {edu.institution}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ======================== OVERLAPPING CONTACT CARD ======================== */}
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
