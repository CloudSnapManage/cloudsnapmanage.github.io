import React, { useState } from 'react';
import { ExternalLink, Github, PackageOpen } from 'lucide-react';
import { Project } from '../types';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-surface transition-colors duration-200 hover:border-primary/40"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/5 bg-black/20">
        {project.image && !imageFailed ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface to-black/80 text-white/40">
            <PackageOpen size={34} aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">{project.category ?? 'Project'}</span>
          </div>
        )}
        {project.status && (
          <span className="absolute right-3 top-3 rounded-md border border-white/15 bg-background/90 px-2.5 py-1 text-xs font-medium text-white/80">
            {project.status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-5">
          {project.category && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary/90">
              {project.category}
            </p>
          )}
          <h3 className="mb-2 text-xl font-semibold leading-snug text-white transition-colors group-hover:text-primary sm:text-2xl">
            {project.title}
          </h3>
          <p className="text-sm leading-6 text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-auto space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/5 bg-white/[0.04] px-2.5 py-1 text-xs text-white/65"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.codeUrl || project.demoUrl || project.pypiUrl || project.documentationUrl) && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-4">
              {project.codeUrl && project.codeUrl !== '#' && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source on GitHub`}
                  className="inline-flex min-h-8 items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Github size={16} aria-hidden="true" /> GitHub
                </a>
              )}
              {project.pypiUrl && project.pypiUrl !== '#' && (
                <a
                  href={project.pypiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on PyPI`}
                  className="inline-flex min-h-8 items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <PackageOpen size={16} aria-hidden="true" /> PyPI
                </a>
              )}
              {project.documentationUrl && project.documentationUrl !== '#' && (
                <a
                  href={project.documentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Documentation <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              {project.demoUrl && project.demoUrl !== '#' && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo`}
                  className="ml-auto inline-flex min-h-8 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Live demo <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
