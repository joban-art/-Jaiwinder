import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '../../data/portfolioData';
import { ResilientImage } from '../ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const gallery = project
    ? [project.col2Image, project.col1Images[0], project.col1Images[1]]
    : [];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-[32px] sm:rounded-[44px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="text-4xl sm:text-5xl font-black leading-none tabular-nums text-[#D7E2EA]">
                  {project.number}
                </span>
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 block">
                    {project.category}
                  </span>
                  <h2
                    id="project-modal-title"
                    className="text-xl sm:text-3xl font-medium uppercase text-[#D7E2EA]"
                  >
                    {project.name}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-full border-2 border-[#D7E2EA]/50 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="w-full h-[260px] sm:h-[400px] rounded-[28px] overflow-hidden bg-[#141416] mb-4">
              <ResilientImage
                src={gallery[activeIndex] ?? project.col2Image}
                alt={`${project.name} preview frame ${activeIndex + 1}`}
                fallbackLabel={`${project.name} · Frame ${activeIndex + 1}`}
                className="w-full h-full object-cover block"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View frame ${idx + 1} for ${project.name}`}
                  className={`h-20 sm:h-24 rounded-2xl overflow-hidden border-2 transition-opacity cursor-pointer ${
                    activeIndex === idx
                      ? 'border-[#D7E2EA] opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <ResilientImage
                    src={imgUrl}
                    alt={`${project.name} thumbnail ${idx + 1}`}
                    fallbackLabel={`0${idx + 1}`}
                    className="w-full h-full object-cover block"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#D7E2EA]/15">
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 max-w-xl leading-relaxed">
                {project.summary}
              </p>
              <button
                type="button"
                onClick={() => onRequestSimilar(project.name)}
                className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-7 py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inquire Similar
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
