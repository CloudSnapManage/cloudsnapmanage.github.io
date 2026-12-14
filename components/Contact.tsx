import React from 'react';
import { Github, Lock, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="border-t border-white/10 bg-background py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Contact</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have a project or technical question?
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-muted">
              Email is the best way to get in touch. You can also explore my public work on GitHub.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="mailto:std.shrijan@gmail.com"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Mail size={18} aria-hidden="true" /> Email me
            </a>
            <a
              href="https://github.com/CloudSnapManage"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 font-semibold text-white/85 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Shrijan Paudel</p>
          <a
            href="#home"
            className="w-fit rounded-sm transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Back to top
          </a>
          <a
            href="#/admin"
            className="inline-flex w-fit items-center gap-1.5 rounded-sm text-white/40 transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Lock size={13} aria-hidden="true" /> Admin
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
