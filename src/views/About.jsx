"use client";
import ScrollReveal from "@/components/ScrollReveal";
import { PROFILE } from "@/data/profile";
import Button from "@/components/Button";
import { goPage, handleDownloadCV, openMail, openPhone } from "@/utils/sharedService";
import Badge from "@/components/Badge";

export default function About() {
    return (
        <section id="about" className="relative z-10 bg-transparent mt-10 lg:mt-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-borderPrimary/80 bg-white p-6 card-shadow sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-16">
                        <div className="lg:hidden block mt-2">
                            <p className="title">About Me</p>
                            <h2 className="subtitle">{PROFILE.aboutHeading}</h2>
                        </div>
                        <div className="flex flex-col items-center lg:col-span-5 -mt-5 lg:mt-0">
                            <div className="relative w-full max-w-[340px] rounded-xl bg-surface p-5 pb-12">
                                <div className="rounded-xl border border-borderPrimary/90 bg-white p-5 soft-shadow">
                                    <div className="flex items-center gap-3.5 border-b border-surface pb-4">
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white">
                                            {PROFILE.brandInitial}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-base font-bold text-textPrimary">{PROFILE.fullName}</p>
                                            <p className="truncate text-xs font-medium text-primary">{PROFILE.title}</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 space-y-2.5 text-xs text-textSecondary">
                                        <div className="flex items-center gap-2.5">
                                            <Badge iconSide="left" iconName="code" iconSize={14} badgeDesign={'flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary'} />
                                            <span>Web, Mobile &amp; .NET APIs</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Badge iconSide="left" iconName="database" iconSize={14} badgeDesign={'flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary'} />
                                            <span>SQL, MySQL &amp; MongoDB</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Badge iconSide="left" iconName="cloud" iconSize={14} badgeDesign={'flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary'} />
                                            <span>Azure, Aws &amp; GitHub.</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-primary-tint px-3 py-2 text-xs font-medium text-primary-dark">
                                        <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                                        <span>{PROFILE.availabilityNote}</span>
                                    </div>
                                </div>
                                <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-borderPrimary bg-white p-2 soft-shadow">
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'} aria-label="Send email" title="Send email"
                                        iconSide={"left"} iconName={"mail"} iconSize={18} onConfirm={() => openMail()} />
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'} aria-label="Call phone number" title="Call phone number"
                                        iconSide={"left"} iconName={"phone"} iconSize={18} onConfirm={() => openPhone()} />
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'} aria-label="Download CV" title="Download CV"
                                        iconSide={"left"} iconName={"download"} iconSize={18} onConfirm={() => handleDownloadCV()} />
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'} aria-label="View projects" title="View projects"
                                        iconSide={"left"} iconName={"briefcase"} iconSize={18} onConfirm={() => goPage("projects")} />
                                </div>
                            </div>
                        </div>

                        <div className="pt-0 lg:col-span-7 lg:pt-0">
                            <p className="title hidden lg:flex">About Me</p>
                            <h2 className="mt-2 subtitle hidden lg:flex">{PROFILE.aboutHeading}</h2>

                            <div className="mt-2 lg:mt-5 content">
                                {PROFILE.aboutParagraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                            <div className="mt-8 flex flex-wrap items-center justify-center sm:justify-normal gap-4">
                                <Button btnType={'primary'} btnName={"My Projects"} btnDesign={'w-full max-w-xs sm:w-45 normalButton px-7 py-3.5'}
                                    iconSide={"right"} iconName={"arrowRight"} iconSize={18} onConfirm={() => goPage("projects")} />
                                <Button btnType={'outline-btn'} btnName={"Download CV"} btnDesign={'w-full max-w-xs sm:w-45 normalButton px-6 py-3.5'}
                                    iconSide={"left"} iconName={"download"} iconSize={18} onConfirm={() => handleDownloadCV()} />
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}