import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onContact,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white border border-[#E5E5E2] rounded-2xl overflow-hidden shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[#E5E5E2]">
          <div className="flex items-center gap-2 text-xs text-[#57534E] font-mono tabular-nums">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#57534E] hover:text-[#18181B] hover:bg-[#F8F8F7] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
          {project.image && (
            <MediaFrame
              src={project.image}
              alt={project.imageAlt || project.title}
              title={project.title}
              subtitle={project.category}
              className="rounded-xl border border-[#E5E5E2]"
              aspectClassName="aspect-[16/9]"
            />
          )}

          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18181B] text-balance"
            >
              {project.title}
            </h2>
            <p className="text-base text-[#3F3F46] leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E5E5E2]">
            <div>
              <p className="text-xs font-medium text-[#57534E]">Role</p>
              <p className="mt-1 text-sm font-medium text-[#18181B]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#57534E]">Measured Outcome</p>
              <p className="mt-1 text-sm font-medium text-[#18181B]">{project.outcome}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold font-sans text-[#18181B]">
              Architecture &amp; Execution Notes
            </h3>
            <ul className="space-y-2.5 text-sm text-[#3F3F46] leading-relaxed list-disc pl-5">
              {project.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E5E5E2]">
            <p className="text-xs font-mono text-[#57534E]">
              {project.stack.join(' · ')}
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-[#18181B] bg-white border border-[#E5E5E2] hover:border-[#18181B] rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContact();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
              >
                <span>Discuss Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
