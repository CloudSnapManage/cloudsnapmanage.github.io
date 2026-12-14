import React from 'react';
import { TECH_STACK } from '../constants';
import { motion } from 'framer-motion';

const TechStack: React.FC = () => {
  const categories = Array.from(new Set(TECH_STACK.map((item) => item.category)));

  return (
    <section id="tech-stack" className="border-y border-white/5 bg-surface/40 py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Tools & technologies</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">My working stack</h2>
          <p className="mt-4 leading-7 text-muted">
            Technologies I use in projects and workflows, alongside areas I continue to explore.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.16) }}
              className="rounded-xl border border-white/10 bg-background/70 p-5 sm:p-6"
            >
              <h3 className="mb-4 border-b border-white/10 pb-3 text-base font-semibold text-white">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {TECH_STACK.filter((item) => item.category === category).map((tech) => (
                  <li
                    key={tech.name}
                    className="rounded-md border border-white/5 bg-white/[0.04] px-3 py-1.5 text-sm text-white/75"
                  >
                    {tech.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
