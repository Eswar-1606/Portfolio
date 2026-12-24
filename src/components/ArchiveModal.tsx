import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectDetail } from '../data/portfolioData';

interface ArchiveModalProps {
  item: ProjectDetail | null;
  onClose: () => void;
}

export function ArchiveModal({ item, onClose }: ArchiveModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[620px] bg-[#161616] border border-[#2E2E2E] p-6 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.65)] -rotate-[1.2deg]">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#9A9A9A] tabular-nums">
              {item.year}
              <span aria-hidden="true"> · </span>
              {item.company}
              {item.venue ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {item.venue}
                </>
              ) : null}
              <span aria-hidden="true"> · </span>
              <span className="text-[#FF6B6B]">{item.kind}</span>
            </p>
            <h2
              id="archive-modal-title"
              className="mt-2 font-display uppercase text-3xl sm:text-4xl leading-[1.02] tracking-[0.01em] text-[#F2F2F2]"
            >
              {item.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 text-[#9A9A9A] hover:text-[#FF6B6B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B6B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <hr className="my-5 border-0 border-t border-[#2E2E2E]" />

        <p className="text-[15px] sm:text-base leading-[1.7] text-[#F2F2F2]/90">
          {item.summary}
        </p>

        {item.highlights.length > 0 && (
          <div className="mt-6">
            <h3 className="font-condensed uppercase text-sm font-semibold tracking-[0.08em] text-[#9A9A9A]">
              Notes
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm sm:text-[15px] leading-[1.6] text-[#F2F2F2]/85">
              {item.highlights.map((note) => (
                <li key={note} className="flex gap-3">
                  <span
                    className="font-marker text-[#FF6B6B] select-none shrink-0"
                    aria-hidden="true"
                  >
                    *
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-link inline-flex items-center gap-1.5 font-mono text-xs text-[#FF6B6B] py-2 px-1"
              >
                {item.externalLabel ?? 'Visit live website'}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="zine-link font-mono text-xs text-[#9A9A9A] cursor-pointer py-2 px-1"
          >
            Close note
          </button>
        </div>
      </div>
    </div>
  );
}
