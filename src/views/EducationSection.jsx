import EducationCard from "@/components/EducationCard";
import ScrollReveal from "@/components/ScrollReveal";
import { EDUCATION } from "@/data/skills";

export default function EducationSection(){
    return(
            <section id="education" className="bg-white pt-12 lg:pt-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="mx-auto max-w-2xl text-center">
                <p className="title">Academic Background </p>
                <h2 className="mt-2 subtitle">Education </h2>
              </ScrollReveal>

              <div className="mt-10 lg:mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {EDUCATION.map((item, idx) => (
                  <ScrollReveal key={item.id} delay={idx * 70}>
                    <EducationCard item={item}/>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
    )
}