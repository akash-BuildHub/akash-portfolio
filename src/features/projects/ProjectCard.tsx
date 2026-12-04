import { ArrowUpRight, Info } from 'lucide-react';
import type { Project } from './projects.data';

interface ProjectCardProps { project: Project; onDetails: () => void; }

const ProjectCard = ({ project, onDetails }: ProjectCardProps) => (
  <article className="project-card group">
    <div className="project-card-heading">
      <span className="project-icon"><project.icon size={25} strokeWidth={1.7} /></span>
      <h3>{project.title}</h3>
      <button type="button" onClick={onDetails} aria-label={`View ${project.title} details`} className="project-card-arrow"><Info size={18} /></button>
    </div>
    <div className="project-card-image"><img src={project.image} alt={`${project.title} illustration`} loading="lazy" decoding="async" /></div>
    <p className="project-card-description">{project.description}</p>
    <div className="project-card-tags">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
    <div className="mt-auto flex items-center justify-between gap-2 pt-1"><span className="text-xs text-foreground/50">{project.year}</span><button type="button" onClick={onDetails} className="project-details-link">Details <ArrowUpRight size={14} /></button></div>
  </article>
);

export default ProjectCard;
