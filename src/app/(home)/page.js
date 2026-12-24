import Navbar from "@/views/Navbar";
import Footer from "@/views/Footer";
import ProjectsSection from "@/views/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Home from "@/views/Home";
import About from "@/views/About";
import Process from "@/views/Process";
import Experience from "@/views/ExperienceSection";
import BannerSection from "@/views/BannerSection";
import SkillsSection from "@/views/SkillsSection";
import EducationSection from "@/views/EducationSection";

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
          <BannerSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
