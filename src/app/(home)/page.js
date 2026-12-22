import Image from "next/image";
import profileImage from "@/assets/images/profile.png";
import {
  CTA_BANNER,
  HERO_STATS,
  PROCESS_SECTION,
  PROFILE,
} from "@/data/profile";
import { EXPERIENCE } from "@/data/experience";
import {
  ADDITIONAL_TECHNOLOGIES,
  EDUCATION,
  SKILL_GROUPS,
} from "@/data/skills";
import Navbar from "@/views/Navbar";
import Footer from "@/views/Footer";
import IconComponent from "@/components/IconComponent";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#A53DFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* ======================== HERO SECTION ======================== */}
        <section id="home" className="hero-ambient-bg pt-12 lg:pt-20">
          <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left column */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EDD8FF] bg-white/80 px-4 py-1.5 text-sm font-medium text-[#8431CC] shadow-sm backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#A53DFF]" />
                  {PROFILE.title}
                </span>

                <h1 className="mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-[#132238] sm:text-5xl lg:text-[62px]">
                  {PROFILE.greeting}
                  <span className="block text-[#132238]">{PROFILE.fullName}</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#556070] sm:text-lg">
                  {PROFILE.summary}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#A53DFF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#A53DFF]/25 transition-colors hover:bg-[#8431CC] sm:text-base"
                  >
                    Say Hello!
                    <IconComponent
                      iconName="arrowRight"
                      iconSize={18}
                      iconColor="#FFFFFF"
                    />
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 rounded-md border border-[#A53DFF] bg-white px-6 py-3.5 text-sm font-semibold text-[#A53DFF] transition-colors hover:bg-[#F6EBFF] sm:text-base"
                  >
                    <IconComponent iconName="download" iconSize={18} />
                    Download CV
                  </a>
                </div>

                {/* Classic Picto 3-card lavender stat strip */}
                <div className="mt-12 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
                  {HERO_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg bg-[#EDD8FF]/55 px-3 py-4 text-center backdrop-blur-sm sm:px-5 sm:py-5"
                    >
                      <p className="text-2xl font-bold text-[#132238] sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#556070] sm:text-sm">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right column: Crisp studio-framed portrait sized to match 281x281 source */}
              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="relative w-full max-w-[340px]">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#EDD8FF] via-white to-[#C4F5E9]/70 blur-xl"
                  />
                  <div className="relative rounded-3xl border border-[#E6E8EB]/90 bg-white p-5 picto-card-shadow sm:p-6">
                    <div className="overflow-hidden rounded-2xl bg-white">
                      <Image
                        src={profileImage}
                        alt={PROFILE.photoAlt}
                        preload={true}
                        sizes="(max-width: 640px) 260px, 290px"
                        className="mx-auto aspect-square w-full max-w-[281px] object-contain"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#F0F1F3] pt-4">
                      <div>
                        <p className="text-sm font-bold text-[#132238]">
                          {PROFILE.fullName}
                        </p>
                        <p className="text-xs font-medium text-[#697484]">
                          {PROFILE.title}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EBFF] text-[#A53DFF]">
                        <IconComponent iconName="code" iconSize={20} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== OVERLAPPING ABOUT CARD ======================== */}
        <section
          id="about"
          className="relative z-10 -mt-14 bg-transparent lg:-mt-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#E6E8EB]/80 bg-white p-6 picto-card-shadow sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-16">
                {/* Left portrait + floating quick-action bar */}
                <div className="flex flex-col items-center lg:col-span-5">
                  <div className="relative w-full max-w-[320px] rounded-xl bg-[#F0F1F3] p-5 pb-12">
                    <div className="overflow-hidden rounded-lg bg-white p-2 shadow-sm">
                      <Image
                        src={profileImage}
                        alt={PROFILE.photoAlt}
                        sizes="(max-width: 640px) 240px, 270px"
                        className="mx-auto aspect-square w-full max-w-[260px] object-contain"
                      />
                    </div>

                    {/* Signature floating action pill bar (only verified links) */}
                    <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[#E6E8EB] bg-white p-2 picto-soft-shadow">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        aria-label={`Email ${PROFILE.fullName}`}
                        className="flex h-10 w-10 items-center justify-center rounded-md text-[#A53DFF] transition-colors hover:bg-[#A53DFF] hover:text-white"
                      >
                        <IconComponent iconName="mail" iconSize={18} />
                      </a>
                      <a
                        href={PROFILE.phoneHref}
                        aria-label={`Call ${PROFILE.fullName}`}
                        className="flex h-10 w-10 items-center justify-center rounded-md text-[#A53DFF] transition-colors hover:bg-[#A53DFF] hover:text-white"
                      >
                        <IconComponent iconName="phone" iconSize={18} />
                      </a>
                      <a
                        href={PROFILE.resumeUrl}
                        download={PROFILE.resumeFileName}
                        aria-label="Download resume PDF"
                        className="flex h-10 w-10 items-center justify-center rounded-md text-[#A53DFF] transition-colors hover:bg-[#A53DFF] hover:text-white"
                      >
                        <IconComponent iconName="download" iconSize={18} />
                      </a>
                      <a
                        href="#projects"
                        aria-label="Jump to portfolio projects"
                        className="flex h-10 w-10 items-center justify-center rounded-md text-[#A53DFF] transition-colors hover:bg-[#A53DFF] hover:text-white"
                      >
                        <IconComponent iconName="briefcase" iconSize={18} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right bio */}
                <div className="pt-4 lg:col-span-7 lg:pt-0">
                  <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
                    About Me
                  </p>
                  <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#132238] sm:text-4xl">
                    {PROFILE.aboutHeading}
                  </h2>

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#556070]">
                    {PROFILE.aboutParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 rounded-md bg-[#A53DFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8431CC]"
                    >
                      My Projects
                    </a>
                    <a
                      href={PROFILE.resumeUrl}
                      download={PROFILE.resumeFileName}
                      className="inline-flex items-center gap-2 rounded-md border border-[#E6E8EB] bg-white px-6 py-3 text-sm font-semibold text-[#132238] transition-colors hover:border-[#A53DFF] hover:text-[#A53DFF]"
                    >
                      <IconComponent iconName="download" iconSize={18} />
                      Download CV
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ======================== WORK PROCESS (2x2 staggered grid) ======================== */}
        <section
          id="process"
          className="-mt-16 bg-[#F0F1F3] pb-20 pt-36 lg:-mt-20 lg:pb-28 lg:pt-44"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left description */}
              <ScrollReveal className="lg:col-span-5">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
                  Core Capabilities
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#132238] sm:text-4xl lg:text-[44px]">
                  {PROCESS_SECTION.heading}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#697484]">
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
                      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#EDD8FF]/70 text-[#A53DFF] transition-colors group-hover:bg-[#A53DFF] group-hover:text-white">
                        <IconComponent iconName={item.icon} iconSize={26} />
                      </div>
                      <h3 className="mt-6 text-lg font-semibold text-[#132238]">
                        {item.step}. {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#556070]">
                        {item.description}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================== EXPERIENCE TIMELINE ======================== */}
        <section id="experience" className="bg-[#F8F9FB] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
                Career Journey
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#132238] sm:text-4xl lg:text-[44px]">
                Experience
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#697484]">
                3 years of hands-on full stack delivery across product teams,
                building reliable APIs, data systems, and modern web interfaces.
              </p>
            </ScrollReveal>

            <div className="mt-14 space-y-8">
              {EXPERIENCE.map((job, idx) => (
                <ScrollReveal key={job.id} delay={idx * 90}>
                  <article className="relative overflow-hidden rounded-2xl border border-[#E6E8EB] bg-white p-6 picto-soft-shadow sm:p-8 lg:p-10">
                    {/* Left purple accent stripe */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 top-0 w-1.5 ${
                        job.isCurrent ? "bg-[#A53DFF]" : "bg-[#EDD8FF]"
                      }`}
                    />

                    <div className="flex flex-col gap-4 border-b border-[#F0F1F3] pb-6 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F6EBFF] text-[#A53DFF]">
                          <IconComponent iconName="building" iconSize={22} />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-xl font-bold text-[#132238] sm:text-2xl">
                              {job.company}
                            </h3>
                            {job.isCurrent && (
                              <span className="rounded-full bg-[#EDD8FF] px-3 py-0.5 text-xs font-semibold text-[#8431CC]">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-base font-medium text-[#A53DFF]">
                            {job.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-lg bg-[#F8F9FB] px-4 py-2 text-sm font-semibold text-[#2B384C] md:shrink-0">
                        <IconComponent
                          iconName="calendar"
                          iconSize={16}
                          iconColor="#A53DFF"
                        />
                        {job.period}
                      </div>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-[#556070]">
                      {job.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {job.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2B384C]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F6EBFF]">
                            <IconComponent
                              iconName="check"
                              iconSize={12}
                              iconColor="#A53DFF"
                            />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F1F3] pt-5">
                      <div className="flex flex-wrap gap-2">
                        {job.projectTitles.map((title) => (
                          <span
                            key={title}
                            className="rounded-md bg-[#F0F1F3] px-2.5 py-1 text-xs font-semibold text-[#132238]"
                          >
                            {title}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A53DFF] transition-colors hover:text-[#8431CC]"
                      >
                        View projects
                        <IconComponent iconName="arrowRight" iconSize={15} />
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== PROJECTS / PORTFOLIO ======================== */}
        <ProjectsSection />

        {/* ======================== DARK NAVY CTA BAND ======================== */}
        <section className="bg-[#132238] py-20 text-center text-white lg:py-24">
          <ScrollReveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              {CTA_BANNER.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A5ACB5]">
              {CTA_BANNER.description}
            </p>
            <div className="mt-8">
              <a
                href={CTA_BANNER.buttonHref}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#A53DFF] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#8431CC] sm:text-base"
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
        <section id="skills" className="bg-[#F0F1F3] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left sticky intro column */}
              <ScrollReveal className="lg:sticky lg:top-28 lg:col-span-5">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
                  Technical Stack
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#132238] sm:text-4xl lg:text-[44px]">
                  Skills &amp; Tools
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#697484]">
                  Technologies I work with regularly to build responsive
                  front-end applications, secure .NET backends, scalable
                  databases, and real-time cloud integrations.
                </p>

                <div className="mt-7 rounded-xl border border-[#E6E8EB] bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#87909D]">
                    Also used in summary &amp; projects
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ADDITIONAL_TECHNOLOGIES.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F6EBFF] px-2.5 py-1 text-xs font-medium text-[#8431CC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#A53DFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8431CC]"
                  >
                    Say Hello!
                  </a>
                </div>
              </ScrollReveal>

              {/* Right elevated stack cards with purple hover accent bar */}
              <div className="space-y-4 lg:col-span-7">
                {SKILL_GROUPS.map((group, idx) => (
                  <ScrollReveal key={group.category} delay={idx * 50}>
                    <article className="group relative overflow-hidden rounded-xl border border-[#E6E8EB]/60 bg-white p-6 picto-soft-shadow transition-all hover:border-[#EDD8FF]">
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-1.5 bg-transparent transition-colors group-hover:bg-[#A53DFF]"
                      />
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F6EBFF] text-[#A53DFF] transition-colors group-hover:bg-[#A53DFF] group-hover:text-white">
                            <IconComponent iconName={group.icon} iconSize={20} />
                          </span>
                          <div>
                            <h3 className="text-lg font-semibold text-[#132238]">
                              {group.category}
                            </h3>
                            <p className="mt-1 text-sm text-[#697484]">
                              {group.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2 sm:pl-15">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-[#E6E8EB] bg-[#F8F9FB] px-3.5 py-1.5 text-sm font-medium text-[#132238] transition-colors group-hover:border-[#EDD8FF] group-hover:bg-[#F6EBFF]/50"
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
              <p className="text-sm font-semibold uppercase tracking-widest text-[#A53DFF]">
                Academic Background
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#132238] sm:text-4xl lg:text-[44px]">
                Education
              </h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {EDUCATION.map((edu, idx) => (
                <ScrollReveal key={edu.id} delay={idx * 70}>
                  <article className="flex h-full flex-col rounded-xl border border-[#E6E8EB] bg-white p-7 picto-hover-shadow">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDD8FF]/70 text-[#A53DFF]">
                        <IconComponent iconName={edu.icon} iconSize={24} />
                      </span>
                      <span className="rounded-full bg-[#F6EBFF] px-3.5 py-1 text-sm font-bold text-[#8431CC]">
                        {edu.score}
                      </span>
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#87909D]">
                      {edu.level}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#132238]">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#556070]">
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
  );
}
