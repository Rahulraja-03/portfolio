import IconComponent from "@/components/IconComponent";
import ProcessCard from "@/components/ProcessCard";
import ScrollReveal from "@/components/ScrollReveal";
import { PROCESS_SECTION } from "@/data/profile";

export default function Process() {
    return (
        <section id="process" className="bg-surface pb-20 lg:pb-28 -mt-16 lg:-mt-20 pt-36 lg:pt-44">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    <ScrollReveal className="lg:col-span-5">
                        <p className="title">Core Capabilities</p>
                        <h2 className="mt-2 subtitle">{PROCESS_SECTION.heading}</h2>
                        <div className="mt-5 content">
                            {PROCESS_SECTION.paragraphs.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                        {PROCESS_SECTION.steps.map((item, idx) => (
                            <ScrollReveal key={item.title} delay={idx * 70} className={idx % 2 === 1 ? "sm:mt-8" : ""}>
                                <ProcessCard icon={item.icon} step={item.step} title={item.title} description={item.description} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}