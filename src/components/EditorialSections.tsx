import { useState } from 'react';
import {
  ABOUT_ED_NOTE,
  ABOUT_PARAGRAPHS,
  EXPERIENCE_ROLES,
  HACKATHONS_AND_ACTIVITIES,
  PROJECTS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
  type ProjectDetail,
} from '../data/portfolioData';

interface EditorialSectionsProps {
  onSelectDetail: (detail: ProjectDetail) => void;
}

type ArchiveFilter = 'All' | 'Hackathon' | 'Activity';

function SlantedRule({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-[#2E2E2E] zine-divider-tilt ${className}`}
    />
  );
}

export function EditorialSections({ onSelectDetail }: EditorialSectionsProps) {
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>('All');

  const filteredArchive =
    archiveFilter === 'All'
      ? HACKATHONS_AND_ACTIVITIES
      : HACKATHONS_AND_ACTIVITIES.filter((entry) => entry.category === archiveFilter);

  return (
    <main className="relative z-10 mx-auto w-full max-w-[1160px] px-6 sm:px-10 md:px-14 pb-20 sm:pb-24 space-y-16 sm:space-y-20 md:space-y-24 overflow-x-clip">
      {/* === ABOUT === */}
      <section
        id="about"
        aria-labelledby="heading-about"
        className="pt-4"
      >
        <SlantedRule className="mb-7 sm:mb-9" />
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,20fr)_minmax(0,80fr)] gap-6 md:gap-10 items-start">
          <div className="md:sticky md:top-24 self-start">
            <h2
              id="heading-about"
              className="font-display uppercase text-2xl sm:text-[1.75rem] tracking-[0.03em] leading-none text-[#F2F2F2] -rotate-[2.2deg] origin-left"
            >
              About
            </h2>
          </div>

          <div className="zine-tilt grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-9 text-[15px] sm:text-[16px] leading-[1.68] text-[#E6E6E6]">
            <p className="max-w-[52ch]">{ABOUT_PARAGRAPHS[0]}</p>
            <div className="flex flex-col gap-5 max-w-[52ch]">
              <p>{ABOUT_PARAGRAPHS[1]}</p>
              <p className="font-mono text-[12px] leading-[1.6] text-[#9A9A9A]">
                {ABOUT_ED_NOTE}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* === LINKS === */}
      <section
        id="links"
        aria-labelledby="heading-links"
      >
        <SlantedRule className="mb-7 sm:mb-9" />
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,20fr)_minmax(0,80fr)] gap-5 md:gap-10 items-start">
          <div className="md:sticky md:top-24 self-start">
            <h2
              id="heading-links"
              className="font-display uppercase text-2xl sm:text-[1.75rem] tracking-[0.03em] leading-none text-[#F2F2F2] -rotate-[2.2deg] origin-left"
            >
              Links
            </h2>
          </div>

          <nav
            aria-label="Profile and project links"
            className="zine-tilt flex flex-wrap items-center gap-x-8 gap-y-4 text-[16px] sm:text-[17px] text-[#F2F2F2]"
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="zine-link whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* === EXPERIENCE === */}
      <section
        id="experience"
        aria-labelledby="heading-experience"
      >
        <SlantedRule className="mb-7 sm:mb-9" />
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,20fr)_minmax(0,80fr)] gap-6 md:gap-10 items-start">
          <div className="md:sticky md:top-24 self-start">
            <h2
              id="heading-experience"
              className="font-display uppercase text-2xl sm:text-[1.75rem] tracking-[0.03em] leading-none text-[#F2F2F2] -rotate-[2.2deg] origin-left"
            >
              Experience
            </h2>
          </div>

          <div className="zine-tilt divide-y divide-[#2E2E2E]">
            {EXPERIENCE_ROLES.map((role, idx) => (
              <div
                key={`${role.company}-${role.years}`}
                className={`grid grid-cols-1 sm:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] gap-3 sm:gap-8 items-baseline ${
                  idx === 0 ? 'pb-6 sm:pb-7' : 'py-6 sm:py-7'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="font-condensed uppercase font-semibold text-xl sm:text-[1.45rem] tracking-[0.02em] leading-none text-[#F2F2F2]">
                      {role.company}
                    </span>
                    <span className="font-mono text-[12px] text-[#9A9A9A] tabular-nums">
                      {role.years}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#9A9A9A]">
                    {role.title}
                    {role.location ? ` · ${role.location}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[15px] text-[#F2F2F2]">
                  {role.topics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSelectDetail(topic)}
                      className="zine-link cursor-pointer text-left py-0.5"
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PROJECTS === */}
      <section
        id="projects"
        aria-labelledby="heading-projects"
      >
        <SlantedRule className="mb-7 sm:mb-9" />
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,20fr)_minmax(0,80fr)] gap-6 md:gap-10 items-start">
          <div className="md:sticky md:top-24 self-start">
            <h2
              id="heading-projects"
              className="font-display uppercase text-2xl sm:text-[1.75rem] tracking-[0.03em] leading-none text-[#F2F2F2] -rotate-[2.2deg] origin-left"
            >
              Projects
            </h2>
          </div>

          <div className="zine-tilt divide-y divide-[#2E2E2E]">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className={`grid grid-cols-1 sm:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] gap-3 sm:gap-8 items-baseline ${
                  idx === 0 ? 'pb-6 sm:pb-7' : 'py-6 sm:py-7'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectDetail(project.detail)}
                    className="zine-link font-condensed uppercase font-semibold text-xl sm:text-[1.35rem] tracking-[0.02em] leading-[1.1] text-left text-[#F2F2F2] cursor-pointer"
                  >
                    {project.name}
                  </button>
                  <p className="mt-1.5 font-mono text-[12px] text-[#9A9A9A]">
                    {project.tools}
                  </p>
                </div>

                <div className="space-y-2.5 text-[15px] leading-[1.6] text-[#DCDCDC]">
                  <p>{project.description}</p>
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="zine-link inline-flex items-center gap-1 font-mono text-[12px] text-[#FF6B6B]"
                    >
                      {project.externalLabel ?? 'Live site'}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SKILLS === */}
      <section
        id="skills"
        aria-labelledby="heading-skills"
      >
        <SlantedRule className="mb-7 sm:mb-9" />
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,20fr)_minmax(0,80fr)] gap-6 md:gap-10 items-start">
          <div className="md:sticky md:top-24 self-start">
            <h2
              id="heading-skills"
              className="font-display uppercase text-2xl sm:text-[1.75rem] tracking-[0.03em] leading-none text-[#F2F2F2] -rotate-[2.2deg] origin-left"
            >
              Skills
            </h2>
          </div>

          <div className="zine-tilt divide-y divide-[#2E2E2E]">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.category}
                className={`grid grid-cols-1 sm:grid-cols-[minmax(0,36fr)_minmax(0,64fr)] gap-2 sm:gap-8 items-baseline ${
                  idx === 0 ? 'pb-5 sm:pb-6' : 'py-5 sm:py-6'
                }`}
              >
                <div>
                  <h3 className="font-condensed uppercase font-semibold text-lg sm:text-[1.25rem] tracking-[0.02em] leading-tight text-[#F2F2F2]">
                    {group.category}
                  </h3>
                  {group.note && (
                    <p className="mt-1 font-mono text-[11px] text-[#9A9A9A]">
                      {group.note}
                    </p>
                  )}
                </div>

                <p className="text-[15px] leading-[1.65] text-[#DCDCDC]">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === HACKATHONS & ELSEWHERE === */}
      <section
        id="hackathons"
        aria-labelledby="heading-hackathons"
      >
        <SlantedRule className="mb-7 sm:mb-9" />
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,20fr)_minmax(0,80fr)] gap-6 md:gap-10 items-start">
          <div className="md:sticky md:top-24 self-start -rotate-[2.2deg] origin-left">
            <h2
              id="heading-hackathons"
              className="font-display uppercase text-2xl sm:text-[1.75rem] tracking-[0.03em] leading-none text-[#F2F2F2]"
            >
              Hackathons
            </h2>

            {/* Quiet unboxed filter controls */}
            <div
              role="group"
              aria-label="Filter hackathons and activities"
              className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[12px]"
            >
              {(['All', 'Hackathon', 'Activity'] as const).map((option) => {
                const isActive = archiveFilter === option;
                const label =
                  option === 'All'
                    ? 'All'
                    : option === 'Hackathon'
                      ? 'Hackathons'
                      : 'Campus';
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setArchiveFilter(option)}
                    aria-pressed={isActive}
                    className={`cursor-pointer whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FF6B6B] ${
                      isActive
                        ? 'text-[#FF6B6B] underline underline-offset-4 decoration-[#FF6B6B]'
                        : 'text-[#9A9A9A] hover:text-[#F2F2F2]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="zine-tilt space-y-4 sm:space-y-4.5">
            {filteredArchive.map((entry) => (
              <li
                key={entry.id}
                className="grid grid-cols-1 sm:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] gap-1 sm:gap-6 items-baseline pb-3.5 border-b border-[#2E2E2E]/55 last:border-b-0"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <button
                    type="button"
                    onClick={() => onSelectDetail(entry.detail)}
                    className="zine-link text-left text-[15px] sm:text-[16px] leading-[1.45] text-[#F2F2F2] cursor-pointer"
                  >
                    {entry.title}
                  </button>
                  {entry.externalUrl && (
                    <a
                      href={entry.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="zine-link font-mono text-[11px] text-[#FF6B6B] whitespace-nowrap"
                    >
                      Site ↗
                    </a>
                  )}
                </div>
                <span className="font-mono text-[12px] sm:text-[13px] text-[#9A9A9A] sm:text-right">
                  {entry.meta}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
