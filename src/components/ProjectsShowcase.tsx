import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
  limit?: number;
  onViewAll?: () => void;
}

const CATEGORIES: ('All' | ProjectItem['category'])[] = [
  'All',
  'Security',
  'AI Tools',
  'Data & BI',
  'Media & Web',
];

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  onSelectProject,
  limit,
  onViewAll,
}) => {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === filter);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section aria-labelledby="work-heading" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-medium text-[#57534E]">GitHub Showcase · @IsmayilOfficial</p>
          <h2
            id="work-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight text-balance"
          >
            Security prototypes, AI tools, data analytics, and web apps.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEFEB] rounded-xl self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#18181B] shadow-xs'
                    : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, index) => {
          const isWideHeroTile = !limit && index === 0 && filter === 'All';

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className={`group text-left bg-white border border-[#E5E5E2] hover:border-[#C9C9C3] rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer ${
                isWideHeroTile ? 'md:col-span-2' : ''
              }`}
            >
              {project.image ? (
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  title={project.title}
                  subtitle={project.category}
                  aspectClassName={isWideHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  className="w-full border-b border-[#E5E5E2]"
                />
              ) : (
                <div className="px-6 pt-6 pb-2 flex items-center justify-between border-b border-[#E5E5E2] bg-[#F8F8F7]">
                  <span className="text-xs font-mono text-[#57534E]">
                    GitHub Repository
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#57534E]">
                    {project.year}
                  </span>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#57534E]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                  </div>

                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#18181B] group-hover:text-[#2563EB] transition-colors text-balance">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E2] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#18181B] truncate">
                    {project.outcome}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] whitespace-nowrap shrink-0">
                    {project.liveLabel}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {onViewAll && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E5E5E2] hover:border-[#18181B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Browse Featured GitHub Work ({PROJECTS.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
