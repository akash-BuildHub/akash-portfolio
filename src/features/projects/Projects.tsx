import { useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, X, ExternalLink, Github } from 'lucide-react';
import { useCallback, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import { projects, type Project } from './projects.data';

const featuredProjectIds = [
  'ai-person-tracking',
  'ai-hrms-attendance',
  'emotion-recognition',
  'cricket-shot-analysis',
  'all-in-one-ocr',
];
const featuredProjectOrder = new Map(featuredProjectIds.map((id, index) => [id, index]));
const carouselProjects = [
  ...projects.filter((project) => featuredProjectOrder.has(project.id)).sort((a, b) => featuredProjectOrder.get(a.id)! - featuredProjectOrder.get(b.id)!),
  ...projects.filter((project) => !featuredProjectOrder.has(project.id)),
];
const carouselGroups = Array.from({ length: Math.ceil(carouselProjects.length / 5) }, (_, index) =>
  carouselProjects.slice(index * 5, index * 5 + 5),
);
const projectCategories: Record<string, string> = {
  'ai-person-tracking': 'AI / Computer Vision',
  'ai-hrms-attendance': 'HRMS / AI',
  'emotion-recognition': 'AI / Computer Vision',
  'cricket-shot-analysis': 'Sports AI',
  'all-in-one-ocr': 'NLP / OCR',
};

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [page, setPage] = useState(0);
  const [pageStops, setPageStops] = useState<number[]>([0]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [hasRevealed, setHasRevealed] = useState(false);
  const stopsRef = useRef<number[]>([0]);
  const collapsedScrollRef = useRef(0);
  const collapseTimerRef = useRef<number | undefined>(undefined);

  const measureStops = useCallback(() => {
    if (isExpanded) return;
    const viewport = viewportRef.current;
    const card = viewport?.querySelector<HTMLElement>('.projects-slide');
    if (!viewport || !card || !projects.length) return;
    const gap = Number.parseFloat(getComputedStyle(viewport).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const perPage = Math.max(1, Math.round((viewport.clientWidth + gap) / step));
    const slideCount = viewport.querySelectorAll<HTMLElement>('.projects-slide').length;
    const lastStart = Math.max(0, slideCount - perPage);
    const starts = [0];
    for (let start = perPage; start < lastStart; start += perPage) starts.push(start);
    if (lastStart > 0 && starts[starts.length - 1] !== lastStart) starts.push(lastStart);
    const positions = starts.map((start) => Math.min(start * step, maxScroll));
    stopsRef.current = positions;
    setPageStops(positions);
    const nearest = positions.reduce((best, value, index) => Math.abs(value - viewport.scrollLeft) < Math.abs(positions[best] - viewport.scrollLeft) ? index : best, 0);
    setPage(nearest);
  }, [isExpanded]);

  const goTo = (index: number) => {
    const viewport = viewportRef.current;
    const stops = stopsRef.current;
    if (!viewport || !stops.length) return;
    const next = Math.max(0, Math.min(index, stops.length - 1));
    setPage(next);
    viewport.scrollTo({ left: stops[next], behavior: 'smooth' });
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    measureStops();
    const observer = new ResizeObserver(measureStops);
    observer.observe(viewport);
    window.addEventListener('resize', measureStops);
    return () => { observer.disconnect(); window.removeEventListener('resize', measureStops); };
  }, [measureStops]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasRevealed) return;
    if (!('IntersectionObserver' in window)) {
      setHasRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHasRevealed(true);
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [hasRevealed]);

  useEffect(() => {
    if (isExpanded) return;
    const frame = requestAnimationFrame(() => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      viewport.scrollLeft = collapsedScrollRef.current;
      measureStops();
    });
    return () => cancelAnimationFrame(frame);
  }, [isExpanded, measureStops]);

  useEffect(() => () => {
    if (collapseTimerRef.current !== undefined) window.clearTimeout(collapseTimerRef.current);
  }, []);

  return (
    <section ref={sectionRef} id="projects" className={`projects-section relative overflow-hidden py-12 sm:py-16 md:py-20${hasRevealed ? ' is-revealed' : ''}`}>
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <header className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold uppercase leading-[.98] tracking-[.04em] text-white sm:text-4xl md:text-5xl"><span className="projects-heading-part projects-heading-first">My Work</span>{' '}<span className="projects-heading-part projects-heading-second text-primary">&amp; Expertise</span></h2>
            <div className="projects-heading-underline mt-5 h-0.5 w-40 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <div className="project-intro-copy projects-intro-reveal md:self-center md:translate-x-3 md:translate-y-2">
            <p className="project-intro-text text-xs leading-[1.8] tracking-wide text-foreground/75 sm:text-sm">
              <span className="project-intro-line">Showcasing my work at the intersection of creativity, technology, and innovation,</span>
              <span className="project-intro-line">turning ambitious ideas into impactful real-world solutions.</span>
            </p>
            <button
              type="button"
              aria-expanded={isExpanded}
              disabled={isCollapsing}
              onClick={() => {
                if (isExpanded) {
                  setIsCollapsing(true);
                  collapseTimerRef.current = window.setTimeout(() => {
                    setIsExpanded(false);
                    setIsCollapsing(false);
                  }, 340);
                  return;
                }
                if (viewportRef.current) collapsedScrollRef.current = viewportRef.current.scrollLeft;
                setIsExpanded(true);
              }}
              className="project-view-all projects-viewall-reveal"
            >
              {isExpanded ? 'Show Less ↑' : 'View All Works ↗'}
            </button>
          </div>
        </header>

        <div className="relative">
          {!isExpanded && pageStops.length > 1 && <button type="button" aria-label="Previous projects" disabled={page === 0} onClick={() => goTo(page - 1)} className="projects-nav left-2 disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft size={18} /></button>}
          <div
            ref={viewportRef}
            onPointerDown={(event) => {
              if (isExpanded || event.pointerType === 'touch' || event.button !== 0) return;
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
            onScroll={(event) => {
              const position = event.currentTarget.scrollLeft;
              const stops = stopsRef.current;
              const nearest = stops.reduce((best, stop, index) => Math.abs(stop - position) < Math.abs(stops[best] - position) ? index : best, 0);
              setPage((current) => current === nearest ? current : nearest);
            }}
            className={`projects-viewport${isExpanded ? ' is-expanded' : ' projects-bento-viewport'}${isCollapsing ? ' is-collapsing' : ''}`}
            aria-label={isExpanded ? 'All projects' : 'Project carousel'}
          >
            {isExpanded
              ? projects.map((project, index) => <div key={project.id} className="projects-slide" style={{ '--card-index': index } as CSSProperties}><ProjectCard project={project} onDetails={() => setSelected(project)} /></div>)
              : carouselGroups.map((group, index) => {
                  const [featured, ...compact] = group;
                  if (!featured) return null;
                  return (
                    <div key={featured.id} className="projects-slide projects-bento-slide" style={{ '--card-index': index } as CSSProperties}>
                      <article className="projects-bento-featured project-bento-surface">
                        <img className="projects-bento-featured-image" src={featured.image} alt={`${featured.title} illustration`} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
                        <div className="projects-bento-featured-content">
                          <span className="projects-bento-category"><featured.icon size={14} />{projectCategories[featured.id] ?? 'AI / Software'}</span>
                          <h3>{featured.title}</h3>
                          <p>{featured.shortDescription}</p>
                          <button type="button" onClick={() => setSelected(featured)} className="projects-bento-cta">View Project <ExternalLink size={15} /></button>
                        </div>
                      </article>
                      <div className={`projects-bento-compact-grid${compact.length < 4 ? ' is-short' : ''}`}>
                        {compact.map((project) => (
                          <button key={project.id} type="button" onClick={() => setSelected(project)} className="projects-bento-compact project-bento-surface" aria-label={`View ${project.title} details`}>
                            <img src={project.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
                            <span className="projects-bento-compact-content">
                              <span className="projects-bento-category"><project.icon size={13} />{projectCategories[project.id] ?? 'AI / Software'}</span>
                              <span className="projects-bento-compact-title">{project.title}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
          </div>
          {!isExpanded && pageStops.length > 1 && <button type="button" aria-label="Next projects" disabled={page === pageStops.length - 1} onClick={() => goTo(page + 1)} className="projects-nav right-2 disabled:cursor-not-allowed disabled:opacity-35"><ArrowRight size={18} /></button>}
        </div>
        {!isExpanded && pageStops.length > 1 && <div className="mt-6 flex justify-center gap-2.5" role="tablist" aria-label="Project carousel pages">{pageStops.map((_, index) => <button key={index} type="button" role="tab" aria-label={'Go to project page ' + (index + 1)} aria-selected={page === index} onClick={() => goTo(index)} className={'h-2.5 rounded-full transition-all duration-300 ' + (page === index ? 'w-14 bg-primary shadow-[0_0_14px_hsl(var(--primary)/0.7)]' : 'w-10 bg-white/15 hover:bg-white/30')} />)}</div>}
      </div>
      {selected && <div className="project-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-dialog">
        <button type="button" className="project-dialog-close" aria-label="Close project details" onClick={() => setSelected(null)}><X /></button>
        <img className="project-dialog-image" src={selected.image} alt={selected.title} />
        <div className="project-dialog-content"><p className="text-xs uppercase tracking-[.22em] text-primary">Project details{selected.status ? ` · ${selected.status}` : ""}</p><h3 id="project-dialog-title" className="mt-2 text-2xl font-bold text-white">{selected.title}</h3>{selected.originalTitle && <p className="mt-1 text-sm text-foreground/55">Originally: {selected.originalTitle}</p>}<p className="mt-4 leading-relaxed text-foreground/80">{selected.fullDescription}</p>{selected.features.length > 0 && <><h4 className="mt-5 font-semibold text-primary">Technology stack</h4><div className="mt-2 flex flex-wrap gap-2">{selected.features.map((item) => <span key={item} className="project-tag">{item}</span>)}</div></>}<div className="mt-6 flex flex-wrap gap-3">{selected.githubUrl && <a className="project-link" href={selected.githubUrl} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>}{selected.link && <a className="project-link" href={selected.link} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Live project</a>}</div></div>
      </section></div>}
    </section>
  );
};

export default Projects;


