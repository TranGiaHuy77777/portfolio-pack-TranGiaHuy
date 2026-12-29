import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import ProjectDetailsModal from '../components/ProjectDetailsModal';
import profileData from '../profile.json';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  businessGoal: string;
  challenges: string;
  learnings: string;
  techStack: string[];
  downloadPath: string;
  github: string;
  demo: string;
  gallery: { type: string; image?: string; title: string; description: string }[];
  subject?: string;
  cover?: string;
  category?: string;
  period?: string;
  links?: { label: string; url: string }[];
  demoNote?: string;
}

const DISPLAY_ORDER = [
  'stock-ai',
  'ai-cinema',
  'hylo-tech',
  'mt5-trading-system',
  'parking-building-management',
  'mumcare-platform',
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const orderedProjects: Project[] = [...profileData.projects].sort((a, b) => {
    const idxA = DISPLAY_ORDER.indexOf(a.id);
    const idxB = DISPLAY_ORDER.indexOf(b.id);
    return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
  });

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,168,128,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-width-1440 mx-auto px-6 md:px-12 w-full flex flex-col gap-12">
        {/* Unified Projects Section Header */}
        <div className="flex flex-col items-center gap-2 mb-4 text-center">
          <span className="text-[10px] font-bold font-sora tracking-[0.25em] text-primary uppercase">
            PROJECTS SHOWCASE
          </span>
          <h2 className="text-3xl md:text-5xl font-sora text-white leading-tight font-extrabold tracking-tight mt-2">
            Selected <span className="font-serif italic font-normal text-primary">Works</span> & Engineering
          </h2>
          <div className="w-16 h-[1px] bg-primary mt-4" />
        </div>

        {/* Clean Symmetrical Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full mx-auto items-stretch">
          {orderedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Detailed Fullscreen Modal */}
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
}
