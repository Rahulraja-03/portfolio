"use client";
import ScrollReveal from "@/components/ScrollReveal";
import { PROFILE } from "@/data/profile";
import ProfileCard from "@/components/ProfileCard";
import Button from "@/components/Button";
import { goPage, handleDownloadCV, openMail, openPhone } from "@/utils/sharedService";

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
                            <div className="relative w-full max-w-[320px] rounded-xl bg-surface p-5 pb-12">
                                <ProfileCard isDetail={false} />
                                <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-borderPrimary bg-white p-2 soft-shadow">
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'}
                                        iconSide={"left"} iconName={"mail"} iconSize={18} onConfirm={() => openMail()} />
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'}
                                        iconSide={"left"} iconName={"phone"} iconSize={18} onConfirm={() => openPhone()} />
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'}
                                        iconSide={"left"} iconName={"download"} iconSize={18} onConfirm={() => handleDownloadCV()} />
                                    <Button btnType={'iconBtn'} btnDesign={'h-10 w-10 normalButton'}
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
                                <Button btnType={'primary'} btnName={"My Projects"} btnDesign={'w-80 sm:w-45 normalButton px-7 py-3.5'}
                                    iconSide={"right"} iconName={"arrowRight"} iconSize={18} onConfirm={() => goPage("projects")} />
                                <Button btnType={'outline-btn'} btnName={"Download CV"} btnDesign={'w-80 sm:w-45 normalButton px-6 py-3.5'}
                                    iconSide={"left"} iconName={"download"} iconSize={18} onConfirm={() => handleDownloadCV()} />
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}