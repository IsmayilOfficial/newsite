import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NOTES, NoteArticle } from '../data/portfolioData';

interface NotesSectionProps {
  onSelectArticle: (article: NoteArticle) => void;
  limit?: number;
  onViewAll?: () => void;
}

const TOPICS: ('All' | NoteArticle['category'])[] = [
  'All',
  'QA Craft',
  'Architecture',
  'Field Notes',
];

export const NotesSection: React.FC<NotesSectionProps> = ({
  onSelectArticle,
  limit,
  onViewAll,
}) => {
  const [topicFilter, setTopicFilter] = useState<'All' | NoteArticle['category']>('All');

  const filtered =
    topicFilter === 'All'
      ? NOTES
      : NOTES.filter((article) => article.category === topicFilter);

  const visibleNotes = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section aria-labelledby="notes-heading" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-medium text-[#57534E]">QA &amp; Engineering Notes</p>
          <h2
            id="notes-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight text-balance"
          >
            Notes on QA discipline, SQL checks, and lessons across 142 repositories.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter writing notes by topic"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEFEB] rounded-xl self-start md:self-auto"
        >
          {TOPICS.map((topic) => {
            const active = topicFilter === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setTopicFilter(topic)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#18181B] shadow-xs'
                    : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-[#E5E5E2] rounded-2xl divide-y divide-[#E5E5E2]">
        {visibleNotes.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={() => onSelectArticle(article)}
            className="group w-full text-left p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF9F7] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] cursor-pointer"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-[#57534E]">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#18181B] group-hover:text-[#2563EB] transition-colors text-balance">
                {article.title}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] whitespace-nowrap shrink-0">
              <span>Read Essay</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>
        ))}
      </div>

      {onViewAll && (
        <div>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E5E5E2] hover:border-[#18181B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Read All Writing Updates ({NOTES.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
