import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import ProjectCard from './ProjectCard';
import { ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';

const FEATURED_COUNT = 6;

const Projects: React.FC = () => {
  const { projects, otherRepos, customSections } = useData();
  const [showAll, setShowAll] = useState(false);
  const featuredProjects = showAll ? projects : projects.slice(0, FEATURED_COUNT);
  const remainingCount = Math.max(0, projects.length - FEATURED_COUNT) + otherRepos.length;

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Selected work</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Projects</h2>
          <p className="mt-4 leading-7 text-muted">
            A curated set of web applications, Linux utilities, and developer tools. Each project links to its source and, where available, a live demo or package.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
          {showAll && otherRepos.map((repo, index) => (
            <ProjectCard key={`repo-${repo.title}`} project={repo} index={projects.length + index} />
          ))}
        </div>

        {remainingCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((expanded) => !expanded)}
              aria-expanded={showAll}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white/85 transition-colors hover:border-primary/50 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {showAll ? 'Show fewer projects' : `View all projects (${projects.length + otherRepos.length})`}
              {showAll ? <ChevronUp size={17} aria-hidden="true" /> : <ChevronDown size={17} aria-hidden="true" />}
            </button>
          </div>
        )}

        {customSections.map((section) => (
          <div key={section.id} className="mt-20">
            <h3 className="mb-7 flex items-center gap-3 text-2xl font-semibold text-white">
              {section.icon ? (
                <span aria-hidden="true" className="text-2xl">{section.icon}</span>
              ) : (
                <FolderGit2 className="text-primary" aria-hidden="true" />
              )}
              {section.title}
            </h3>
            {section.items.length > 0 ? (
              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
                {section.items.map((item, index) => (
                  <ProjectCard key={`${section.id}-${item.title}`} project={item} index={index} />
                ))}
              </div>
            ) : (
              <p className="text-muted">No projects in this section yet.</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
