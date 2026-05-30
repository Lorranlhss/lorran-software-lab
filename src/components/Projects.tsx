import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projetos em destaque"
          title="Soluções com narrativa, contexto e arquitetura."
          description="Cada projeto comunica um problema real, uma decisão técnica e um caminho de evolução para produto."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
