import React from 'react';
import { RouteKey, SITE_PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (route: RouteKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#E5E5E2] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-editorial text-base font-semibold text-[#18181B]">
            {SITE_PROFILE.fullName}
          </p>
          <p className="text-xs text-[#57534E]">
            {SITE_PROFILE.title} · {SITE_PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#57534E]">
          {(['home', 'about', 'work', 'notes', 'contact'] as RouteKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onNavigate(key)}
              className="capitalize hover:text-[#18181B] transition-colors whitespace-nowrap cursor-pointer"
            >
              {key}
            </button>
          ))}
        </nav>

        <p className="text-xs text-[#57534E] font-mono tabular-nums">
          © 2026 {SITE_PROFILE.brand}
        </p>
      </div>
    </footer>
  );
};
