import React, { useState } from 'react';
import { SKILL_GROUPS, SITE_PROFILE, TIMELINE, TimelineEntry } from '../data/portfolioData';

interface AboutSectionProps {
  compact?: boolean;
  onReadMore?: () => void;
}

const TRACKS: ('All' | TimelineEntry['track'])[] = [
  'All',
  'QA & Testing',
  'IT Systems',
  'Builder',
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  compact = false,
  onReadMore,
}) => {
  const [trackFilter, setTrackFilter] = useState<'All' | TimelineEntry['track']>('All');

  const visibleTimeline =
    trackFilter === 'All'
      ? TIMELINE
      : TIMELINE.filter((item) => item.track === trackFilter);

  const displayedTimeline = compact ? visibleTimeline.slice(0, 3) : visibleTimeline;

  return (
    <section aria-labelledby="about-heading" className="space-y-14">
      {/* Biography & Practice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-medium text-[#57534E]">Biography &amp; Practice</p>
          <h2
            id="about-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight text-balance"
          >
            Four years in IT operations, focused on QA engineering and resilient builds.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-5 text-base text-[#3F3F46] leading-relaxed max-w-[65ch]">
          <p>
            I&apos;m Ismayil Tahmazov, an IT Specialist with 4+ years of hands-on infrastructure support at Efir-az MMC, now focused on manual and automated QA engineering. I test web applications for real business logic—regression, role permissions, API behavior in Postman, and calculated report accuracy verified directly in SQL.
          </p>
          {!compact && (
            <p>
              My GitHub spans over 140 repositories dating back to 2019 across Android (Kotlin and Java), Python &amp; Jupyter data analysis, Swift, and modern TypeScript, React, and Rust prototypes. I build rapidly with AI tools and treat every project as a live test lab—hunting edge cases, verifying real vs. simulated boundaries, and fixing root causes rather than symptoms.
            </p>
          )}
          <div className="pt-1 flex flex-wrap items-center gap-6 text-xs font-mono text-[#57534E]">
            <span>Based in {SITE_PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{SITE_PROFILE.title}</span>
          </div>
          {compact && onReadMore && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onReadMore}
                className="text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer"
              >
                Read full biography and skills breakdown
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Skills & Experience Timeline */}
      <div className="space-y-8 pt-8 border-t border-[#E5E5E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#57534E]">Career &amp; Capabilities</p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18181B]">
              Experience Timeline
            </h3>
          </div>

          <div
            role="group"
            aria-label="Filter experience by focus track"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEFEB] rounded-xl self-start sm:self-auto"
          >
            {TRACKS.map((track) => {
              const active = trackFilter === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setTrackFilter(track)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-[#E5E5E2] rounded-2xl divide-y divide-[#E5E5E2]">
          {displayedTimeline.map((entry) => (
            <div
              key={entry.id}
              className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <p className="text-sm font-mono tabular-nums font-medium text-[#18181B]">
                  {entry.period}
                </p>
                <p className="text-xs text-[#57534E]">
                  {entry.organization} · {entry.location}
                </p>
              </div>

              <div className="md:col-span-8 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-editorial text-xl font-semibold text-[#18181B]">
                    {entry.role}
                  </h4>
                  <span className="text-xs font-mono text-[#57534E]">
                    {entry.track}
                  </span>
                </div>
                <p className="text-sm text-[#3F3F46] leading-relaxed">
                  {entry.summary}
                </p>
                {!compact && (
                  <ul className="space-y-1.5 text-sm text-[#57534E] list-disc pl-5">
                    {entry.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Matrix */}
      {!compact && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="bg-white border border-[#E5E5E2] rounded-2xl p-6 space-y-4"
            >
              <h3 className="font-editorial text-lg font-semibold text-[#18181B]">
                {group.heading}
              </h3>
              <ul className="divide-y divide-[#E5E5E2] text-sm text-[#3F3F46]">
                {group.items.map((skill) => (
                  <li key={skill} className="py-2.5 first:pt-0 last:pb-0">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
