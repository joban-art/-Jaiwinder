import { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { computeProjectCardTargetScale } from '../../utils/portfolioMath';
import { FadeIn } from '../FadeIn';
import { LiveProjectButton } from '../LiveProjectButton';
import { ResilientImage } from '../ResilientImage';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  range: [number, number];
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  range,
  onSelectProject,
}: ProjectCardProps) {
  const targetScale = computeProjectCardTargetScale(index, totalCards, 0.03);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="h-[85vh] sticky top-24 md:top-32 flex items-start justify-center">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top Row: Number, Category, Name, Live Project Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA] tabular-nums shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 6.5vw, 5.5rem)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton
            projectName={project.name}
            onClick={() => onSelectProject(project)}
          />
        </div>

        {/* Bottom Row: 40% / 60% Two-Column Image Grid */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch">
          <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4">
            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141416]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <ResilientImage
                src={project.col1Images[0]}
                alt={`${project.name} showcase detail 1`}
                fallbackLabel={`${project.name} · 01`}
                className="w-full h-full object-cover block"
              />
            </div>

            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141416]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <ResilientImage
                src={project.col1Images[1]}
                alt={`${project.name} showcase detail 2`}
                fallbackLabel={`${project.name} · 02`}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <div className="w-full md:w-[60%]">
            <div className="w-full h-[200px] md:h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141416]">
              <ResilientImage
                src={project.col2Image}
                alt={`${project.name} hero render`}
                fallbackLabel={`${project.name} · Feature`}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, index) => {
          const rangeStart = index * (1 / PROJECTS.length);
          return (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              progress={scrollYProgress}
              range={[rangeStart, 1]}
              onSelectProject={onSelectProject}
            />
          );
        })}
      </div>
    </section>
  );
}
