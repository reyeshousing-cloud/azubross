import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { CtaBanner } from '../components/CtaBanner';
import { ContactSection } from '../components/ContactSection';

export function HomePage({ onSelectService, onSelectProject }) {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection onSelectService={onSelectService} />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <ProjectsSection onSelectProject={onSelectProject} />
      <CtaBanner />
      <ContactSection />
    </>
  );
}
