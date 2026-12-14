import React from 'react';
import { ArrowUpRight, Code2, Terminal } from 'lucide-react';
import { OPEN_SOURCE_FOCUS } from '../constants';

const OpenSource: React.FC = () => {
  return (
    <section className="border-y border-white/5 bg-surface/30 py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid gap-8 rounded-2xl border border-white/10 bg-background/80 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-10">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Current interests</p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {OPEN_SOURCE_FOCUS.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              {OPEN_SOURCE_FOCUS.description}
            </p>
            <a
              href={OPEN_SOURCE_FOCUS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-semibold text-primary transition-colors hover:text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Explore my repositories <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {OPEN_SOURCE_FOCUS.areas.map((area, index) => {
              const Icon = index % 2 === 0 ? Terminal : Code2;
              return (
                <li key={area} className="flex min-h-16 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white/80">
                  <Icon size={18} className="shrink-0 text-primary" aria-hidden="true" />
                  {area}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
