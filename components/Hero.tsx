import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../contexts/DataContext';
import { ArrowDown, ArrowUpRight, Github, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const { heroData } = useData();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/5">
      <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="container relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-[1.2fr_0.8fr] md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative space-y-7"
        >
          <div className="flex items-center gap-3 text-sm font-medium text-primary">
            <span className="h-px w-8 bg-primary" />
            {heroData.name} <span className="text-white/30">/</span> {heroData.title}
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
            {heroData.greeting}
          </h1>

          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {heroData.bio}
          </p>
          <p className="text-sm font-medium text-white/60">
            JavaScript · TypeScript · Python · React · Next.js · Node.js
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore projects <ArrowDown size={17} />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto w-full max-w-sm md:max-w-md"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-surface">
            {heroData.image && !imageFailed ? (
              <img
                src={heroData.image}
                alt={heroData.name}
                className="absolute inset-0 h-full w-full object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface to-black">
                <Sparkles className="h-32 w-32 text-white/10" aria-hidden="true" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <a
              href="https://github.com/CloudSnapManage"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-md bg-black/50 px-3 py-2 text-sm text-white/90 backdrop-blur-sm transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Github size={16} aria-hidden="true" />
              @CloudSnapManage
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;