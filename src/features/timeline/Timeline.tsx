import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { timelineData, type TimelineItem } from "./timeline.data";

gsap.registerPlugin(ScrollTrigger);

interface TimelineProps {
  show: boolean;
}

const TimelineItemComponent = ({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isLeft = index % 2 === 0;
  const imageMatchesContent = item.title === "Personal Journey" || item.title === "Skills";

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: isLeft ? -48 : 48 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: itemRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: isLeft ? 48 : -48 },
        {
          opacity: 1,
          x: 0,
          delay: index * 0.05,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: itemRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, itemRef);

    return () => ctx.revert();
  }, [index, isLeft]);

  return (
    <div
      ref={itemRef}
      className="grid gap-4 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] md:items-center md:gap-8"
    >
      <div
        ref={imageRef}
        className={`timeline-image-frame overflow-hidden rounded-xl border border-primary/30 bg-background/70 shadow-[0_0_24px_hsl(var(--primary)/.08)] md:row-start-1 ${isLeft ? "md:col-start-3" : "md:col-start-1"} ${imageMatchesContent ? "timeline-image-fit-content md:self-stretch" : ""}`}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
          className={`aspect-[16/10] w-full object-cover ${imageMatchesContent ? "md:aspect-auto md:h-full" : ""}`}
        />
      </div>

      <div className="relative z-10 mx-auto shrink-0 md:col-start-2 md:row-start-1">
        <div className="gradient-primary flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16">
          <item.icon className="h-6 w-6 text-primary-foreground sm:h-7 sm:w-7" />
        </div>
      </div>

      <div
        ref={contentRef}
        className={`min-w-0 md:row-start-1 ${isLeft ? "md:col-start-1 md:text-right" : "md:col-start-3 md:text-left"}`}
      >
        <div className="p-4 transition-all duration-500 sm:p-6">
          <h3 className="gradient-text mb-4 text-xl font-bold">{item.title}</h3>
          <ul className="space-y-2">
            {item.content.map((text, i) => {
              const cleanedText = text.replace(/^\s*-\s*/, "");
              const [lead, ...rest] = text.split(" - ");
              const isSkillsSection = item.title === "Skills";
              return (
                <li
                  key={`${item.title}-${i}`}
                  className={`break-words leading-[1.55] text-foreground/80 md:leading-[1.7] ${
                    isSkillsSection ? "flex items-start gap-2 text-left" : "text-justify"
                  }`}
                >
                  {isSkillsSection ? (
                    <>
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{cleanedText}</span>
                    </>
                  ) : rest.length > 0 ? (
                    <>
                      <strong className="text-foreground">{lead}</strong> - {rest.join(" - ")}
                    </>
                  ) : (
                    cleanedText
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Timeline = ({ show }: TimelineProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!show || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [show]);

  if (!show) return null;

  return (
    <section id="timeline" ref={sectionRef} className="relative py-16 sm:py-20 md:py-32">
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <h2 className="section-title">My Journey</h2>

        <div className="relative mx-auto max-w-4xl">
          <div
            ref={lineRef}
            className="absolute bottom-0 left-1/2 top-0 hidden w-1 -translate-x-1/2 origin-top bg-gradient-to-b from-primary via-accent to-primary md:block"
          />

          <div className="space-y-10 sm:space-y-12">
            {timelineData.map((item, index) => (
              <TimelineItemComponent key={`${item.title}-${index}`} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;

