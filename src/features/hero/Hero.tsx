import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import HeroArrow from "./HeroArrow";

const HEADLINE = "My Universe";
const ROLE = "AI Developer";

// Box for the arrow, matching the photo inside the dark panel (see the markup):
// 66% of the section wide. Below xl it is the photo's original placement
// (`background-size: 66%` at `114% 12%`, i.e. left edge 38.76% across); from xl
// up the photo slides 11% of the section width further left.
const ART_BOX =
  "pointer-events-none absolute right-[-4.76%] top-[calc(12%-13vw)] aspect-[1000/1640] w-[66%] xl:right-[6.24%]";

// The giant "Akash" watermark, drawn twice: a solid copy in the page color
// that hides the arrow behind the letters, then the faint original on top.
// Centered; the left padding balances the letter-spacing after the last "H"
// and the glyphs' uneven side bearings, so the letters sit optically centered.
const WATERMARK =
  "watermark-fade pointer-events-none absolute bottom-[-3vw] left-1/2 top-auto -z-0 -translate-x-1/2 scale-y-75 select-none whitespace-nowrap pl-[0.16em] text-[24vw] font-extrabold uppercase leading-none tracking-[0.1em]";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const hasAnimatedStatsRef = useRef(false);
  const [typedRole, setTypedRole] = useState(() =>
    prefersReducedMotion() ? ROLE : "",
  );

  // Entrance: staggered fade-up for the column + a character cascade on the headline.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-reveal", { opacity: 0, y: 24, duration: 0.7, stagger: 0.09 })
        .from(
          ".hero-char",
          {
            opacity: 0,
            yPercent: 120,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.08,
          },
          0.25,
        )
        // Backdrop: the portrait settles in while each set of arrows slides in
        // from its own side toward the subject.
        .from(
          ".hero-portrait",
          {
            opacity: 0,
            scale: 1.05,
            duration: 1.8,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0,
        )
        .from(
          ".hero-arrow",
          { opacity: 0, x: 80, duration: 1.5, clearProps: "opacity,transform" },
          0.3,
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const stats = statsRef.current;
    if (!stats || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedStatsRef.current) return;
        hasAnimatedStatsRef.current = true;
        stats.classList.add("is-cube-animation-visible");
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(stats);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Typewriter effect for the role line.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTypedRole(ROLE.slice(0, i));
      if (i >= ROLE.length) window.clearInterval(id);
    }, 95);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pb-12 pt-24 sm:py-20 md:py-20 lg:min-h-[100svh] lg:py-0 lg:pt-24"
      aria-label="Hero section"
    >
      {/* Home backdrop, back to front. The photo box and the arrow's ART_BOX
          use the same size and position so the arrow stays aligned with the
          subject (the arrow is drawn in the portrait's own units). */}

      {/* The profile photo, faded into the background (30%) and brightened
          1.35× so the face reads clearly without lightening the dark panel.
          Its black backdrop forms that panel, which always starts 38.76%
          across — the photo's original left edge. From xl up the photo slides
          11% of the section width left inside the panel (-17.96% of the
          panel's 61.24% width), and the panel fills in on the right with the
          photo's own backdrop color (#060606 measured along its right edge,
          ×1.35 ≈ #070707) so there's no seam. The photo is 66% of the section
          wide = 107.77% of the panel. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[38.76%] right-0 overflow-hidden opacity-30 xl:bg-[#070707]"
      >
        <div
          className="hero-portrait absolute left-0 top-[calc(12%-13vw)] aspect-[1000/1640] w-[107.77%] bg-cover bg-top bg-no-repeat brightness-[1.35] will-change-transform xl:left-[-17.96%]"
          style={{ backgroundImage: "url('/images/profile/akash-profile.jpeg')" }}
        />
      </div>

      {/* Gold arrow, above the photo so its dark backdrop doesn't dim it; the
          subject's outline is cut out of it, so it passes behind the figure */}
      <div aria-hidden="true" className={ART_BOX}>
        <div className="hero-arrow absolute inset-0 opacity-40 will-change-transform md:opacity-60 lg:opacity-100">
          <HeroArrow />
        </div>
      </div>

      {/* Solid copy of the watermark in the page color: keeps the letters in
          front, hiding the arrow where it crosses them */}
      <span aria-hidden="true" className={`${WATERMARK} text-background`}>
        Akash
      </span>

      {/* Giant faint watermark */}
      <span aria-hidden="true" className={`${WATERMARK} text-white/[0.04]`}>
        Akash
      </span>

      <div className="relative z-10 mx-auto w-full max-w-none px-4 sm:px-6 lg:px-[5.7vw]">
        <div className="w-full max-w-none">
          {/* Left: editorial text column */}
          <div className="text-left">
            {/* Vertical indicator: dot + line + label */}
            <div className="hero-reveal mb-8 flex items-center gap-4 lg:mb-10">
              <span className="flex flex-col items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-primary" />
                <span className="h-10 w-px bg-gradient-to-b from-primary/70 to-transparent" />
              </span>
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.4em] text-foreground/55">
                Portfolio
              </span>
            </div>

            <p className="hero-reveal shimmer-text mb-3 text-sm font-medium uppercase tracking-[0.35em]">
              Welcome to
            </p>

            <h1
              aria-label={`${HEADLINE}°`}
              className="text-5xl font-extrabold uppercase leading-[0.9] tracking-[0.06em] text-white sm:text-6xl md:text-7xl lg:text-8xl"
            >
              {HEADLINE.split("").map((ch, i) => (
                <span key={i} aria-hidden="true" className="hero-char inline-block">
                  {ch === " " ? " " : ch}
                </span>
              ))}
              <span aria-hidden="true" className="hero-char inline-block text-primary">
                &#176;
              </span>
            </h1>

            <div className="hero-reveal mt-7 flex items-center gap-4 sm:mt-9">
              <span className="h-px w-12 bg-primary sm:w-16" />
              <h2
                aria-label={ROLE}
                className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground/85 sm:text-base"
              >
                <span aria-hidden="true">{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[1em] w-[2px] animate-pulse bg-primary align-middle"
                />
              </h2>
            </div>

            <div className="hero-reveal mt-6 max-w-md text-xs uppercase leading-[1.8] tracking-[0.18em] text-foreground/55 sm:text-sm lg:max-w-none">
              <p>Think it, let the AI do it.</p>
            </div>

            <div ref={statsRef} className="hero-stats hero-reveal ml-0 mr-auto mt-8 grid w-full max-w-2xl justify-self-start text-left grid-cols-2 gap-y-5 sm:mt-10 sm:grid-cols-4 sm:gap-y-0">
              {[
                { value: "2.5+", label: "Years of Experience" },
                { value: "20+", label: "Projects Delivered" },
                { value: "10+", label: "Technologies" },
                { value: "15+", label: "AI Solutions" },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={`border-primary/35 ${
                    index === 0 || index === 2 ? "border-l-0 pl-0" : "border-l pl-4"
                  } ${index === 0 ? "sm:border-l-0 sm:pl-0" : "sm:border-l sm:pl-5"}`}
                >
                  <p className="hero-stat-value text-2xl font-semibold leading-none text-primary sm:text-3xl">
                    <span className="hero-stat-number inline-block" style={{ "--stat-index": index } as CSSProperties}>{stat.value}</span>
                  </p>
                  <p className="mt-2 text-xs text-foreground/65 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="hero-reveal mt-9 block w-full max-w-none whitespace-normal [text-wrap:wrap] text-xs uppercase leading-[1.6] tracking-[0.18em] text-foreground/55 sm:text-sm">
              TRANSFORMING INNOVATIVE IDEAS INTO INTELLIGENT, SCALABLE, AND HIGH-PERFORMANCE SOFTWARE SOLUTIONS THAT SOLVE REAL-WORLD CHALLENGES, ENHANCE BUSINESS EFFICIENCY, AND DRIVE TECHNOLOGICAL INNOVATION.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
