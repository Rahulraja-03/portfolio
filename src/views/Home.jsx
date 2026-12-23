"use client";
import { HERO_STATS, PROFILE } from "@/data/profile";
import Button from "@/components/Button";
import { goPage, handleDownloadCV } from "@/utils/sharedService";
import HeroStatusCard from "@/components/HeroStatusCard";
import ProfileCard from "@/components/ProfileCard";

export default function Home() {


    return (
        <>
            <section id="home" className="hero-ambient-bg pt-8 lg:pt-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                        {/* Left column */}
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2 rounded-full border border-primary-soft bg-white/80 px-4 py-1.5 text-sm font-medium text-primary-dark shadow-sm backdrop-blur-sm">
                                <span className="h-2 w-2 rounded-full bg-primary" />
                                {PROFILE.title}
                            </span>

                            <h1 className="mt-5 font-bold leading-[1.12] tracking-tight text-textPrimary text-4xl sm:text-5xl lg:text-[62px]">
                                {PROFILE.greeting}
                                <span className="block">{PROFILE.fullName}</span>
                            </h1>

                            <p className="mt-6 max-w-2xl leading-relaxed text-textSoecondary text-base sm:text-lg">
                                {PROFILE.summary}
                            </p>
                            <div className="flex lg:hidden justify-center mt-6">
                                <ProfileCard />
                            </div>
                            <div className="mt-8 flex flex-wrap items-center justify-center sm:justify-normal gap-4">
                                <Button btnType={'primary'} btnName={"Say Hello!"} btnDesign={'w-80 sm:w-50 normalButton lg:text-base px-7 py-3.5'}
                                    iconSide={"right"} iconName={"arrowRight"} iconSize={18} onConfirm={() => goPage("contact")} />
                                <Button btnType={'outline-btn'} btnName={"Download CV"} btnDesign={'w-80 sm:w-50 normalButton lg:text-base px-6 py-3.5'}
                                    iconSide={"left"} iconName={"download"} iconSize={18} onConfirm={() => handleDownloadCV()} />
                            </div>
                            <div className="mt-12 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
                                {HERO_STATS.map((stat) => (
                                    <HeroStatusCard key={stat.label} label={stat.label} value={stat.value} />
                                ))}
                            </div>
                        </div>

                        <div className="hidden lg:flex justify-center lg:col-span-5 lg:justify-end">
                            <ProfileCard />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}