import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HERO_METRICS,
  MARQUEE_ITEMS,
  NoteArticle,
  ProjectItem,
  RouteKey,
  SITE_PROFILE,
} from './data/portfolioData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MediaFrame } from './components/MediaFrame';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { AboutSection } from './components/AboutSection';
import { NotesSection } from './components/NotesSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ArticleModal } from './components/ArticleModal';

function resolveRouteFromPath(pathname: string): RouteKey {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/about' || clean === '/about.php') return 'about';
  if (clean === '/work') return 'work';
  if (clean === '/notes') return 'notes';
  if (clean === '/contact') return 'contact';
  return 'home';
}

function pathForRoute(route: RouteKey): string {
  if (route === 'home') return '/';
  return `/${route}`;
}

export const App: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState<RouteKey>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NoteArticle | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (route: RouteKey) => {
    const targetPath = pathForRoute(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F7] text-[#18181B]">
      <Header activeRoute={activeRoute} onNavigate={navigate} />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <>
            {/* Split-Screen Editorial Hero */}
            <section className="max-w-[1200px] mx-auto px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
                  <div className="space-y-6">
                    <p className="text-xs font-medium text-[#57534E]">
                      {SITE_PROFILE.kicker} · {SITE_PROFILE.location}
                    </p>
                    <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#18181B] leading-[1.08] tracking-tight text-balance">
                      {SITE_PROFILE.headline}
                    </h1>
                    <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
                      {SITE_PROFILE.lead}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('work')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                    >
                      <span>Explore Selected Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('about')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#18181B] bg-white border border-[#E5E5E2] hover:border-[#18181B] rounded-lg transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                    >
                      <span>About &amp; Experience</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full bg-white border border-[#E5E5E2] rounded-2xl overflow-hidden">
                    <MediaFrame
                      src={SITE_PROFILE.heroImage}
                      alt={SITE_PROFILE.heroImageAlt}
                      title={SITE_PROFILE.fullName}
                      subtitle={SITE_PROFILE.title}
                      aspectClassName="aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                      imgClassName="object-top"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>

              {/* Full-Width Tabular Metrics Strip below Hero Split */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E5E2] border border-[#E5E5E2] rounded-2xl overflow-hidden">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="bg-white p-6 space-y-1.5">
                    <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18181B] font-mono tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs text-[#57534E]">{metric.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Subtle Editorial Marquee Divider Ribbon */}
            <div className="border-y border-[#E5E5E2] bg-white overflow-hidden py-3.5 select-none">
              <div className="animate-marquee text-xs font-mono text-[#57534E] tracking-wide">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
                  (item, index) => (
                    <span key={index} className="flex items-center whitespace-nowrap">
                      <span className="px-5">{item}</span>
                      <span aria-hidden="true" className="text-[#C9C9C3]">
                        ·
                      </span>
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Selected Work Preview */}
            <div className="max-w-[1200px] mx-auto px-6 py-16 sm:py-20">
              <ProjectsShowcase
                limit={3}
                onSelectProject={setSelectedProject}
                onViewAll={() => navigate('work')}
              />
            </div>

            {/* Biography & Timeline Snapshot */}
            <div className="border-t border-[#E5E5E2] bg-white">
              <div className="max-w-[1200px] mx-auto px-6 py-16 sm:py-20">
                <AboutSection compact onReadMore={() => navigate('about')} />
              </div>
            </div>

            {/* Recent Writing Notes */}
            <div className="border-t border-[#E5E5E2]">
              <div className="max-w-[1200px] mx-auto px-6 py-16 sm:py-20">
                <NotesSection
                  limit={3}
                  onSelectArticle={setSelectedArticle}
                  onViewAll={() => navigate('notes')}
                />
              </div>
            </div>

            {/* Contact & Saved Messages */}
            <div className="border-t border-[#E5E5E2] bg-[#F8F8F7]">
              <div className="max-w-[1200px] mx-auto px-6 py-16 sm:py-20">
                <ContactSection />
              </div>
            </div>
          </>
        )}

        {activeRoute === 'about' && (
          <div className="max-w-[1200px] mx-auto px-6 py-12 sm:py-16">
            <AboutSection />
          </div>
        )}

        {activeRoute === 'work' && (
          <div className="max-w-[1200px] mx-auto px-6 py-12 sm:py-16">
            <ProjectsShowcase onSelectProject={setSelectedProject} />
          </div>
        )}

        {activeRoute === 'notes' && (
          <div className="max-w-[1200px] mx-auto px-6 py-12 sm:py-16">
            <NotesSection onSelectArticle={setSelectedArticle} />
          </div>
        )}

        {activeRoute === 'contact' && (
          <div className="max-w-[1200px] mx-auto px-6 py-12 sm:py-16">
            <ContactSection />
          </div>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContact={() => navigate('contact')}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
};

export default App;
