import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X, ExternalLink, Github } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects, type Project } from './projects.data';

const Projects = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const pages = Math.ceil(projects.length / 4);

  const goTo = (index: number) => {
    const next = (index + pages) % pages;
    setPage(next);
    viewportRef.current?.scrollTo({ left: next * viewportRef.current.clientWidth, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="projects-section relative overflow-hidden py-12 sm:py-16 md:py-20">
      <div className="projects-wave" aria-hidden="true" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <header className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold uppercase leading-[.98] tracking-[.04em] text-white sm:text-4xl md:text-5xl">My Work <span className="text-primary">&amp; Expertise</span></h2>
            <div className="mt-5 h-0.5 w-40 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <p className="max-w-xl text-sm leading-[1.8] tracking-wide text-foreground/75 sm:text-base md:text-right">Exploring my work across artificial intelligence, software engineering, full-stack development, and real-world technology solutions.</p>
        </header>

        <div className="relative">
          {pages > 1 && <button type="button" aria-label="Previous projects" onClick={() => goTo(page - 1)} className="projects-nav left-2"><ArrowLeft size={18} /></button>}
          <div
            ref={viewportRef}
            onPointerDown={(event) => {
              if (event.pointerType === 'touch' || event.button !== 0) return;
              const el = event.currentTarget;
              drag.current = { active: true, startX: event.clientX, scrollLeft: el.scrollLeft, moved: false };
              el.classList.add('is-dragging');
              el.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (!drag.current.active || !viewportRef.current) return;
              const dx = event.clientX - drag.current.startX;
              if (Math.abs(dx) > 4) drag.current.moved = true;
              viewportRef.current.scrollLeft = drag.current.scrollLeft - dx;
            }}
            onPointerUp={(event) => {
              drag.current.active = false;
              event.currentTarget.classList.remove('is-dragging');
              if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
            }}
            onPointerCancel={() => { drag.current.active = false; viewportRef.current?.classList.remove('is-dragging'); }}
            onClickCapture={(event) => {
              if (drag.current.moved) { event.preventDefault(); event.stopPropagation(); drag.current.moved = false; }
            }}
            onScroll={(event) => { const el = event.currentTarget; const next = Math.round(el.scrollLeft / el.clientWidth); if (next !== page) setPage(Math.min(next, pages - 1)); }}
            className="projects-viewport"
            aria-label="Project carousel"
          >
            {projects.map((project) => <div key={project.id} className="projects-slide"><ProjectCard project={project} onDetails={() => setSelected(project)} /></div>)}
          </div>
          {pages > 1 && <button type="button" aria-label="Next projects" onClick={() => goTo(page + 1)} className="projects-nav right-2"><ArrowRight size={18} /></button>}
        </div>
        {pages > 1 && <div className="mt-6 flex justify-center gap-2.5" role="tablist" aria-label="Project carousel pages">{Array.from({ length: pages }, (_, index) => <button key={index} type="button" role="tab" aria-label={'Go to project page ' + (index + 1)} aria-selected={page === index} onClick={() => goTo(index)} className={'h-2.5 rounded-full transition-all duration-300 ' + (page === index ? 'w-14 bg-primary shadow-[0_0_14px_hsl(var(--primary)/0.7)]' : 'w-10 bg-white/15 hover:bg-white/30')} />)}</div>}
      </div>
      {selected && <div className="project-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-dialog">
        <button type="button" className="project-dialog-close" aria-label="Close project details" onClick={() => setSelected(null)}><X /></button>
        <img className="project-dialog-image" src={selected.image} alt={selected.title} />
        <div className="project-dialog-content"><p className="text-xs uppercase tracking-[.22em] text-primary">Project details{selected.status ? ` · ${selected.status}` : ""}</p><h3 id="project-dialog-title" className="mt-2 text-2xl font-bold text-white">{selected.title}</h3>{selected.originalTitle && <p className="mt-1 text-sm text-foreground/55">Originally: {selected.originalTitle}</p>}<p className="mt-4 leading-relaxed text-foreground/80">{selected.fullDescription}</p><h4 className="mt-5 font-semibold text-primary">Technology stack</h4><div className="mt-2 flex flex-wrap gap-2">{selected.features.map((item) => <span key={item} className="project-tag">{item}</span>)}</div><div className="mt-6 flex flex-wrap gap-3">{selected.githubUrl && <a className="project-link" href={selected.githubUrl} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>}{selected.link && <a className="project-link" href={selected.link} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Live project</a>}</div></div>
      </section></div>}
    </section>
  );
};

export default Projects;

