import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      className="group glass-card overflow-hidden"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-slate-950">
        <img
          src={project.image}
          alt={`Mockup do projeto ${project.name}`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-20 mix-blend-screen`} />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">{project.type}</span>
          <div className="mt-2 flex items-end justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-white md:text-3xl">{project.name}</h3>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-cyan-300/60 to-transparent sm:block" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="leading-7 text-slate-300">{project.description}</p>
        <div className="mt-5 border-l border-cyan-300/40 pl-4">
          <p className="text-sm font-semibold text-white">Problema que resolve</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">{project.problem}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>
        <ul className="mt-5 space-y-2 text-sm text-slate-300">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyanx" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={project.githubUrl} className="btn btn-secondary" target="_blank" rel="noreferrer">
            <Github size={17} />
            Ver no GitHub
          </a>
          <a href={project.demoUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">
            <ExternalLink size={17} />
            Ver demonstração
          </a>
        </div>
      </div>
    </motion.article>
  );
}
