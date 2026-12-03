import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  FEATURED_GALLERY,
  PROJECTS,
  type CapabilityId,
  type ExperienceCategory,
  type FeaturedWorkItem,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutPortraitSection } from './components/AboutPortraitSection';
import { FeaturedWorkSection } from './components/FeaturedWorkSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { LightboxModal } from './components/LightboxModal';
import { EducationContactSection } from './components/EducationContactSection';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [activeCapability, setActiveCapability] = useState<CapabilityId | null>(null);
  const [experienceCategory, setExperienceCategory] = useState<ExperienceCategory>('All');
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxItem, setLightboxItem] = useState<FeaturedWorkItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const handleExplore = () => {
    const aboutEl = document.getElementById('about');
    aboutEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setActiveCapability(null);
    setExperienceCategory('All');
    setProjectCategory('All');
  };

  const handleStepLightbox = (direction: -1 | 1) => {
    if (!lightboxItem) return;
    const currentIdx = FEATURED_GALLERY.findIndex((item) => item.id === lightboxItem.id);
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + direction + FEATURED_GALLERY.length) % FEATURED_GALLERY.length;
    setLightboxItem(FEATURED_GALLERY[nextIdx]);
  };

  const handleInspectCaseStudyFromLightbox = (projectId: string) => {
    const targetProject = PROJECTS.find((p) => p.id === projectId);
    setLightboxItem(null);
    if (targetProject) {
      setSelectedProject(targetProject);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen studio-grid-bg text-white">
        <Navbar onOpenContact={() => setContactOpen(true)} />

        <main>
          <HeroSection onExplore={handleExplore} />

          <AboutPortraitSection
            activeCapability={activeCapability}
            onSelectCapability={setActiveCapability}
          />

          <FeaturedWorkSection onOpenLightbox={setLightboxItem} />

          <ExperienceSection
            category={experienceCategory}
            onCategoryChange={setExperienceCategory}
            activeCapability={activeCapability}
            onResetFilters={handleResetFilters}
          />

          <ProjectsSection
            category={projectCategory}
            onCategoryChange={setProjectCategory}
            activeCapability={activeCapability}
            onSelectProject={setSelectedProject}
            onResetFilters={handleResetFilters}
          />

          <EducationContactSection onOpenContact={() => setContactOpen(true)} />
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <LightboxModal
          item={lightboxItem}
          onClose={() => setLightboxItem(null)}
          onPrev={() => handleStepLightbox(-1)}
          onNext={() => handleStepLightbox(1)}
          onInspectCaseStudy={handleInspectCaseStudyFromLightbox}
        />

        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
