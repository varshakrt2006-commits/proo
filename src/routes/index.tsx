import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificatesSection from "@/components/CertificatesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useFirebaseData } from "@/hooks/useFirebaseData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Portfolio" },
      { name: "description", content: "My dynamic portfolio." },
    ],
  }),
  component: Index,
});

function Index() {
  const firebaseData = useFirebaseData();

  return (
    <>
      <Navbar data={firebaseData} />
      <HeroSection profile={firebaseData.profile} />
      <AboutSection profile={firebaseData.profile} />
      <EducationSection />
      <SkillsSection skills={firebaseData.skills} />
      <ProjectsSection projects={firebaseData.projects} />
      <AchievementsSection achievements={firebaseData.achievements} />
      <CertificatesSection certificates={firebaseData.certificates} />
      <ContactSection contact={firebaseData.contact} />
      <Footer />
    </>
  );
}
