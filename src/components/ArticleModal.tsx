import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { NoteArticle } from '../data/portfolioData';

interface ArticleModalProps {
  article: NoteArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-[#E5E5E2] rounded-2xl overflow-hidden shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[#E5E5E2]">
          <div className="flex items-center gap-2 text-xs text-[#57534E] font-mono tabular-nums">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#57534E] hover:text-[#18181B] hover:bg-[#F8F8F7] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <article className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <h2
            id="article-modal-title"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18181B] leading-tight text-balance"
          >
            {article.title}
          </h2>

          <p className="text-base text-[#57534E] leading-relaxed">
            {article.excerpt}
          </p>

          <div className="p-5 rounded-xl bg-[#F8F8F7] border border-[#E5E5E2]">
            <p className="text-xs font-medium text-[#57534E] mb-1.5">Key Takeaway</p>
            <p className="text-sm font-medium text-[#18181B] leading-relaxed">
              {article.keyTakeaway}
            </p>
          </div>

          <div className="space-y-4 text-[15px] text-[#27272A] leading-7 max-w-[65ch]">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};
