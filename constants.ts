import { Project, TechItem, HeroData, CustomSection, OpenSourceFocus, AdminCredentials } from './types';

// =================================================================================
// 🟢 HERO SECTION
// =================================================================================
export const HERO_CONTENT: HeroData = {
  "name": "Shrijan Paudel",
  "title": "Full-Stack Developer",
  "greeting": "Building practical software, developer tools, and web experiences.",
  "bio": "I’m Shrijan Paudel, a full-stack developer with around two years of experience building React-based applications across frontend and backend technologies. I work with JavaScript, TypeScript, Python, React, Next.js, Node.js, and practical AI integrations.",
  "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Me/Me%20(6).jpg"
};

// =================================================================================
// 🟢 PROJECTS SECTION
// =================================================================================
export const PROJECTS: Project[] = [
  {
    title: 'Resolve Converter',
    description: 'A Linux desktop utility for batch conversion between MP4 and MOV using codec settings suited to DaVinci Resolve workflows. Built with PyQt6 and FFmpeg and distributed on PyPI.',
    tags: ['Python', 'PyQt6', 'FFmpeg', 'Linux', 'Wayland'],
    category: 'Desktop Applications',
    codeUrl: 'https://github.com/CloudSnapManage/resolveconverter',
    pypiUrl: 'https://pypi.org/project/resolve-converter/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/resolveconverter/main/src/resolve_converter/assets/resolve-converter.svg'
  },
  {
    title: 'Send Over',
    description: 'A browser-based file transfer app that connects devices directly using WebRTC through PeerJS, without routing file contents through a storage service.',
    tags: ['React', 'TypeScript', 'WebRTC', 'PeerJS', 'Tailwind CSS'],
    category: 'Web Applications',
    codeUrl: 'https://github.com/CloudSnapManage/SendOver',
    demoUrl: 'https://cloudsnapmanage.github.io/SendOver/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/SendOver-S1.png'
  },
  {
    title: 'DevLog',
    description: 'A developer-focused application for recording progress across projects and tasks, built with Next.js, TypeScript, and Lexical. The project is in alpha testing.',
    tags: ['Next.js', 'TypeScript', 'Lexical', 'Tailwind CSS'],
    category: 'Web Applications',
    codeUrl: 'https://github.com/CloudSnapManage/DevLog',
    demoUrl: 'https://cloudsnapmanage.github.io/DevLog/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/DevLog.png',
    status: 'Alpha'
  },
  {
    title: 'Second Brain',
    description: 'An experimental Linux-oriented assistant for Obsidian note workflows, semantic search, and voice interaction. It combines local processing with integrations that may use external AI services.',
    tags: ['Python', 'CLI', 'Obsidian', 'Semantic Search', 'Voice', 'Omarchy'],
    category: 'AI & Automation',
    codeUrl: 'https://github.com/CloudSnapManage/secondbrain',
    status: 'Experimental'
  },
  {
    title: 'ytcli',
    description: 'A keyboard-driven terminal client for YouTube and YouTube Music, with mpv playback, yt-dlp search and downloads, queues, and playlist import/export.',
    tags: ['Python', 'Textual', 'mpv', 'yt-dlp', 'FFmpeg', 'Linux'],
    category: 'Developer Tools',
    codeUrl: 'https://github.com/CloudSnapManage/ytcli',
    pypiUrl: 'https://pypi.org/project/ytcli-tui/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/ytcli/main/assets/mainui.png',
    status: 'Released'
  },
  {
    title: 'PyVerse',
    description: 'A 3D Python-learning game with interactive lessons and an optional Gemini-powered tutor, built with React Three Fiber and Three.js.',
    tags: ['React', 'TypeScript', 'React Three Fiber', 'Three.js', 'Gemini AI'],
    category: 'Experimental Projects',
    codeUrl: 'https://github.com/CloudSnapManage/PyVerse',
    demoUrl: 'https://cloudsnapmanage.github.io/PyVerse/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Pyverse-S1.png'
  },
  {
    title: 'MorphoConvert',
    description: 'A file-conversion web project using React and TypeScript. It is still under development; a public demo is not listed.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Web Applications',
    codeUrl: 'https://github.com/CloudSnapManage/morphoconvert',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Morphoconvert-S1.png',
    status: 'Under development'
  },
  {
    title: 'ReadmePro',
    description: 'A README editor with a live Markdown preview, reusable and custom sections, drag-and-drop ordering, and Markdown or PDF export.',
    tags: ['Next.js', 'TypeScript', 'Markdown', 'Tailwind CSS', 'jsPDF'],
    category: 'Developer Tools',
    codeUrl: 'https://github.com/CloudSnapManage/ReadmePro',
    demoUrl: 'https://cloudsnapmanage.github.io/ReadmePro/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/ReadmePro-S1.png',
    status: 'Live'
  },
  {
    title: 'VIBE',
    description: 'A Next.js starter application. Its repository documentation does not currently describe additional product functionality.',
    tags: ['Next.js', 'TypeScript'],
    category: 'Experimental Projects',
    codeUrl: 'https://github.com/CloudSnapManage/VIBE',
    demoUrl: 'https://cloudsnapmanage.github.io/VIBE/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Vibe-S1.png'
  },
  {
    title: 'ScribbleCraft',
    description: 'A handwriting simulator that turns rich-text input into customizable, multi-page handwritten layouts, with PNG and PDF export.',
    tags: ['Next.js', 'TypeScript', 'Canvas', 'jsPDF', 'Tailwind CSS'],
    category: 'Web Applications',
    codeUrl: 'https://github.com/CloudSnapManage/ScribbleCraft',
    demoUrl: 'https://cloudsnapmanage.github.io/ScribbleCraft/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/ScribbleCraft-S1.png'
  },
  {
    title: 'LyricLand',
    description: 'A lyrics search and personal library app. It fetches lyrics from LRCLIB, saves favorites in the browser, and provides YouTube search and text download links.',
    tags: ['Next.js', 'TypeScript', 'LRCLIB API', 'Local Storage', 'Tailwind CSS'],
    category: 'Web Applications',
    codeUrl: 'https://github.com/CloudSnapManage/lyricland',
    demoUrl: 'https://cloudsnapmanage.github.io/lyricland/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Lyricland-S1.png',
    status: 'Live'
  },
  {
    title: 'BookVerse',
    description: 'A personal library for books, movies, anime, and K-dramas, with search, progress tracking, notes, ratings, and a filterable dashboard.',
    tags: ['Next.js', 'TypeScript', 'Zod', 'Local Storage', 'Tailwind CSS'],
    category: 'Web Applications',
    codeUrl: 'https://github.com/CloudSnapManage/BookVerse',
    demoUrl: 'https://cloudsnapmanage.github.io/BookVerse/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/BookVerse-S1.png',
    status: 'Live'
  },
  {
    title: 'MoeStation 95',
    description: 'A personal archive and blogging project presented through a retro-inspired interface, with Markdown content, themed views, and a media gallery.',
    tags: ['React', 'TypeScript', 'React Router', 'Tailwind CSS'],
    category: 'Experimental Projects',
    codeUrl: 'https://github.com/CloudSnapManage/MoeStation-95',
    demoUrl: 'https://cloudsnapmanage.github.io/MoeStation-95/',
    image: 'https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Moestation95.png',
    status: 'Personal archive'
  }
];
// =================================================================================
// 🟢 REPOSITORIES SECTION
// =================================================================================
export const OTHER_REPOS: Project[] = [
  {
    "title": "Linux Mint Customization",
    "description": "A documented personal reference for customizing the Linux Mint Cinnamon desktop with themes, icons, and desktop tools.",
    "tags": [
      "Linux Mint",
      "Cinnamon DE",
      "GTK Themes",
      "Plank Dock"
    ],
    "category": "Linux & Open Source",
    "codeUrl": "https://github.com/CloudSnapManage/linux-mint-customization",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/linux-mint-customization/refs/heads/main/images/screenshot.png",
    "demoUrl": "https://cloudsnapmanage.github.io/linux-mint-customization/",
    "status": "Released V1.0"
  }
];




// =================================================================================
// 🟢 CUSTOM SECTIONS
// =================================================================================
export const CUSTOM_SECTIONS: CustomSection[] = [];

export const OPEN_SOURCE_FOCUS: OpenSourceFocus = {
  title: 'Linux, open source & developer tools',
  description: 'I explore Arch-based Linux systems, including Omarchy, and build small utilities around everyday desktop and development workflows. I’m interested in learning from open-source communities and contributing where useful; this is an area of interest, not a claim of accepted contributions.',
  areas: ['Arch Linux & Omarchy', 'Linux desktop workflows', 'Developer-focused utilities', 'Small, practical software'],
  githubUrl: 'https://github.com/CloudSnapManage'
};

// =================================================================================
// 🟢 TECH STACK
// =================================================================================
export const TECH_STACK: TechItem[] = [
  { name: 'JavaScript', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Databases' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'SQLite', category: 'Databases' },
  { name: 'Firebase', category: 'Databases' },
  { name: 'AI API integrations', category: 'AI & Automation' },
  { name: 'Local LLM workflows', category: 'AI & Automation' },
  { name: 'Git', category: 'Tools & Environment' },
  { name: 'GitHub', category: 'Tools & Environment' },
  { name: 'Docker', category: 'Tools & Environment' },
  { name: 'Bash', category: 'Tools & Environment' },
  { name: 'Linux', category: 'Tools & Environment' },
  { name: 'Arch Linux / Omarchy', category: 'Tools & Environment' },
];

// =================================================================================
// 🟢 ADMIN USERS
// =================================================================================
export const ADMIN_USERS: AdminCredentials[] = [
  {
    "email": "admin@example.com",
    "passwordHash": "admin123"
  }
];
