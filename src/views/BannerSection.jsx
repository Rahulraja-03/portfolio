'use client'
import Button from "@/components/Button";
import IconComponent from "@/components/IconComponent";
import ScrollReveal from "@/components/ScrollReveal";
import { CTA_BANNER } from "@/data/profile";

export default function BannerSection() {
    return (
        <section className="bg-textPrimary py-20 text-center text-white lg:py-24">
            <ScrollReveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                    {CTA_BANNER.heading}
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-textTertiary">
                    {CTA_BANNER.description}
                </p>
                <div className="flex items-center justify-center mt-8">
                    <Button btnType={'primary'} btnName={CTA_BANNER.buttonLabel} btnDesign={'normalButton px-7 py-3.5 sm:text-base'}
                        iconSide={"right"} iconName={"arrowRight"} iconSize={18} onConfirm={() => goPage("contact")} />
                </div>
            </ScrollReveal>
        </section>
    )
}