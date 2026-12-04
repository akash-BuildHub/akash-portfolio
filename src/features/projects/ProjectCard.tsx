import { ArrowUpRight } from 'lucide-react';
import type { Project } from './projects.data';

interface ProjectCardProps {
  project: Project;
  isActive?: boolean;
  onActivate?: () => void;
  onDeactivate?: () => void;
  isClone?: boolean;
  className?: string;
}

const ProjectCard = ({ project, isClone = false, className = '' }: ProjectCardProps) => (
  <article className={`project-card group ${className}`}>
    <div className="project-card-heading">
      <span className="project-icon"><project.icon size={25} strokeWidth={1.7} /></span>
      <h3>{project.title}</h3>
      {project.link ? (
        <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} (opens in a new tab)`} tabIndex={isClone ? -1 : undefined} className="project-card-arrow"><ArrowUpRight size={19} /></a>
      ) : <span className="project-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>}
    </div>
    <div className="project-card-image">
      {project.image && <img src={project.image} alt={`${project.title} cinematic illustration`} loading="lazy" decoding="async" />}
    </div>
    <p className="project-card-description">{project.description}</p>
    <div className="project-card-tags">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
  </article>
);

export default ProjectCard;
