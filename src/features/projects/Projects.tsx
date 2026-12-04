import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects } from './projects.data';

const Projects = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const pages = Math.ceil(projects.length / 4);
  const visibleProjects = useMemo(() => projects, []);

  const goTo = (nextPage: number) => {
    const safePage = (nextPage + pages) % pages;
    setPage(safePage);
    viewportRef.current?.scrollTo({
      left: safePage * viewportRef.current.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="projects-section relative overflow-hidden pb-16 pt-8 sm:pb-20 sm:pt-12 md:pb-24 md:pt-16">
      <div className="projects-wave" aria-hidden="true" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-start md:justify-between md:gap-12">
          <div>
            <h2 className="text-3xl font-extrabold uppercase leading-[0.95] tracking-[0.04em] text-white sm:text-4xl md:text-5xl">
              My <span className="text-primary">Projects</span>
            </h2>
            <div className="mt-5 h-0.5 w-40 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <p className="max-w-xl text-sm leading-[1.8] tracking-wide text-foreground/75 sm:text-base md:text-right">
            Real-time computer vision systems, AI-powered tools and full-stack
            business applications, built end to end.
          </p>
        </div>

        <div className="relative">
          <button type="button" aria-label="Previous projects" onClick={() => goTo(page - 1)} className="projects-nav left-2">
            <ArrowLeft size={18} />
          </button>
          <div
            ref={viewportRef}
            onScroll={(event) => {
              const el = event.currentTarget;
              const next = Math.round(el.scrollLeft / el.clientWidth);
              if (next !== page) setPage(next);
            }}
            className="projects-viewport"
            aria-label="Project carousel"
          >
            {visibleProjects.map((project) => (
              <div key={project.title} className="projects-slide">
                <ProjectCard project={project} isActive={false} onActivate={() => undefined} onDeactivate={() => undefined} className="w-full" />
              </div>
            ))}
          </div>
          <button type="button" aria-label="Next projects" onClick={() => goTo(page + 1)} className="projects-nav right-2">
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="mt-7 flex justify-center gap-2.5" role="tablist" aria-label="Project carousel pages">
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-label={`Go to project page \${index + 1}`}
              aria-selected={page === index}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 \${page === index ? 'w-14 bg-primary shadow-[0_0_14px_hsl(var(--primary)/0.7)]' : 'w-10 bg-white/15 hover:bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

