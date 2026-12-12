import { useState } from 'react';
import { ContactModal } from './components/modals/ContactModal';
import { ProjectModal } from './components/modals/ProjectModal';
import { AboutSection } from './components/sections/AboutSection';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactService, setContactService] = useState('3D Modeling');

  const handleOpenContact = () => {
    setContactOpen(true);
  };

  const handleRequestSimilar = () => {
    setSelectedProject(null);
    setContactService('3D Modeling');
    setContactOpen(true);
  };

  return (
    <main
      className="bg-[#0C0C0C] min-h-screen w-full"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onOpenContact={handleOpenContact} />
      <MarqueeSection />
      <AboutSection onOpenContact={handleOpenContact} />
      <ServicesSection />
      <ProjectsSection onSelectProject={setSelectedProject} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultProjectType={contactService}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </main>
  );
}
