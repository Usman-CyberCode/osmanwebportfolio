import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { FloatingSocialMenu } from "@/components/FloatingSocialMenu";
import { GsapScrollOrchestrator } from "@/components/GsapScrollOrchestrator";
import { HeroSection } from "@/components/HeroSection";
import { JourneySection } from "@/components/JourneySection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ScrollProgressHud } from "@/components/ScrollProgressHud";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#080609]">
      <GsapScrollOrchestrator />
      <ScrollProgressHud />
      <FloatingSocialMenu />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <JourneySection />
      </main>
      <ContactSection />
    </div>
  );
}
