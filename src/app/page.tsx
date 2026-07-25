import Hero from "@/components/sections/Hero";
import SoftwareSection from "@/components/sections/SoftwareSection";
import CreativeSection from "@/components/sections/CreativeSection";
import MotionSection from "@/components/sections/MotionSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import DocumentationSection from "@/components/sections/DocumentationSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <SoftwareSection />
      <CreativeSection />
      <MotionSection />
      <ExperienceSection />
      <DocumentationSection />
      <ContactSection />
    </main>
  );
}