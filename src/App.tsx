import { useState } from 'react';
import { ArchiveModal } from './components/ArchiveModal';
import { EditorialSections } from './components/EditorialSections';
import { HeroSection } from './components/HeroSection';
import type { ProjectDetail } from './data/portfolioData';

export default function App() {
  const [selectedDetail, setSelectedDetail] = useState<ProjectDetail | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#121212] text-[#F2F2F2]">
      {/* Subtle distressed paper / film grain noise overlay across entire site */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-40 opacity-[0.14] mix-blend-screen"
      />

      <HeroSection />

      <EditorialSections onSelectDetail={setSelectedDetail} />

      {/* Right-aligned coral-red handwritten copyright footer */}
      <footer className="relative z-10 mx-auto w-full max-w-[1160px] px-6 sm:px-10 md:px-14 pb-14 sm:pb-20 pt-2">
        <div className="zine-tilt flex justify-end">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top — Copyright Gulipalli Shanmukeswar"
            className="font-marker text-[#FF6B6B] text-base sm:text-lg tracking-[0.04em] cursor-pointer transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#FF6B6B] focus-visible:outline-offset-4"
          >
            © GULIPALLI SHANMUKESWAR
          </button>
        </div>
      </footer>

      <ArchiveModal
        item={selectedDetail}
        onClose={() => setSelectedDetail(null)}
      />
    </div>
  );
}
