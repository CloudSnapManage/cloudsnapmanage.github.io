import { Project, TechItem, HeroData, CustomSection, AdminCredentials } from './types';

// =================================================================================
// 🟢 HERO SECTION
// =================================================================================
export const HERO_CONTENT: HeroData = {
  "name": "Shrijan Paudel",
  "title": "Available for hire",
  "greeting": "Hi, I'm Shrijan",
  "bio": "I' m a 17-year-old self-taught developer from Nepal, exploring the world of technology. I enjoy building projects, and I'm constantly experimenting, learning, and shaping ideas into products.",
  "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Me/Me%20(6).jpg"
};

// =================================================================================
// 🟢 PROJECTS SECTION
// =================================================================================
export const PROJECTS: Project[] = [
    {
    "title": "Resolve Converter",
    "description": "A high-performance PyQt6 desktop utility for Linux that solves DaVinci Resolve's free-tier codec limitations. Features seamless bidirectional batch conversion between MP4 (H.264/AAC) and MOV (MJPEG/PCM) with multi-threaded FFmpeg job scheduling, drag-and-drop support, and real-time progress tracking.",
    "tags": [
      "Python",
      "PyQt6",
      "FFmpeg",
      "Linux",
      "Wayland",
      "Desktop App",
      "Video Processing",
      "PyPI"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/resolveconverter",
    "pypiUrl": "https://pypi.org/project/resolveconverter/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/resolveconverter/main/src/resolve_converter/assets/resolve-converter.svg"
  },


  {
    "title": "PyVerse",
    "description": "PyVerse is an immersive 3D interactive journey to master Python. Travel through the Constellation of Code, unlocking nodes from Variables to Advanced Metaprogramming with an AI-powered tutor.",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "R3F",
      "Three.js",
      "Tailwind CSS",
      "Gemini AI"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/PyVerse",
    "demoUrl": "https://cloudsnapmanage.github.io/PyVerse/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Pyverse-S1.png"
  },
  {
    "title": "Send Over P2P",
    "description": "SendOver is a secure, direct peer-to-peer file transfer application running entirely in the browser. It enables users to share files of any size between devices without storing data on any intermediate servers.",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "P2P Protocol: PeerJS (WebRTC)",
      "Tailwind CSS",
      "Lucide React"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/SendOver",
    "demoUrl": "https://cloudsnapmanage.github.io/SendOver/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/SendOver-S1.png"
  },

  {
    "title": "DevLog | Log your development progress",
    "description": "Dev Log is a simple and easy to use devlogging platform where users can log their development progress on several of their tasks.",
    "tags": [
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Lexical Text Editor",
      "DevLog"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/DevLog",
    "demoUrl": "https://cloudsnapmanage.github.io/DevLog",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/DevLog.png",
    "status": "Alpha Testing Released"
  },
  
  {
    "title": "MorphoConvert",
    "description": "MorphoConvert is a modern, full-stack web application designed to make file conversion effortless. With a sleek user interface and powerful serverless backend, users can drag and drop files to convert images, audio, video, and documents instantly.",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Axios",
      "FFmpeg",
      "Sharp"
    ],
    "status": "Under Development!",
    "codeUrl": "#",
    "demoUrl": "#",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Morphoconvert-S1.png"
  },
  {
    "title": "ScribbleCraft",
    "description": "Transform your typed text into beautiful, realistic handwriting. This web application provides a real-time canvas that converts your input from a rich text editor into elegant, customizable handwriting.",
    "tags": [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "ShadCN UI",
      "jsPDF",
      "Lucide React"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/scribblecraft",
    "demoUrl": "https://cloudsnapmanage.github.io/ScribbleCraft/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/ScribbleCraft-S1.png"
  },
  {
    "title": "ReadmePro",
    "description": "Create beautiful, professional README.md files in minutes. Features a live preview, pre-built sections, drag-and-drop reordering, custom sections, theming, and one-click export to Markdown or PDF.",
    "tags": [
      "Next.js",
      "React",
      "Tailwind",
      "ShadCN UI",
      "TypeScript",
      "Markdown"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/ReadmePro",
    "demoUrl": "https://cloudsnapmanage.github.io/ReadmePro/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/ReadmePro-S1.png",
    "status": "Live"
  },


  
  {
    "title": "VIBE",
    "description": "A macOS-inspired web dashboard that functions like a desktop environment. Includes sticky notes, note-taking, search functionality, quick website access, and customizable UI.",
    "tags": [
      "Next.js",
      "React 18",
      "Tailwind",
      "Radix UI",
      "Firebase",
      "Genkit AI"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/vibe",
    "demoUrl": "https://cloudsnapmanage.github.io/VIBE/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Vibe-S1.png",
    "status": "Live"
  },
  {
    "title": "LyricLand",
    "description": "A sleek web application for music lovers. Instantly search for song lyrics and save your favorites to a personal library displayed as a virtual bookshelf. Includes YouTube links and offline download.",
    "tags": [
      "Next.js",
      "React",
      "Tailwind",
      "ShadCN UI",
      "TypeScript",
      "Lucide React"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/lyricland",
    "demoUrl": "https://cloudsnapmanage.github.io/lyricland/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Lyricland-S1.png",
    "status": "Live"
  },
  {
    "title": "Book Verse",
    "description": "A modern, personal web application that lets you manage your entire media library with ease. Search for books, movies, anime, and K-dramas, add them to your collection, and track your progress.",
    "tags": [
      "Next.js",
      "React",
      "Tailwind",
      "ShadCN UI",
      "Zod",
      "Recharts",
      "Axios"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/BookVerse",
    "demoUrl": "https://cloudsnapmanage.github.io/BookVerse/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/BookVerse-S1.png",
    "status": "Live"
  },
  {
    "title": "MoeStation 95 | Narrative Archive Hub",
    "description": "MoeStation 95 is a curated personal blogging platform and digital sanctuary inspired by 1990s Japanese lo-fi aesthetics, CRT-era UI, and synthwave culture. It serves as a narrative bridge between nostalgic retro-tech and modern web performance.\n\n",
    "tags": [
      "React",
      "Lucide React",
      "TypeScript"
    ],
    "codeUrl": "https://github.com/CloudSnapManage/MoeStation-95",
    "demoUrl": "https://cloudsnapmanage.github.io/MoeStation-95/",
    "image": "https://raw.githubusercontent.com/CloudSnapManage/site-images-cloudsnapmanage/refs/heads/master/Screenshots/Moestation95.png",
    "status": "Live"
  }

];
// =================================================================================
// 🟢 REPOSITORIES SECTION
// =================================================================================
export const OTHER_REPOS: Project[] = [
  {
    "title": "Linux Mint Customization",
    "description": "A personal reference for transforming the Cinnamon desktop environment into a modern, macOS-inspired workspace, complete with themes, icons, and tools.",
    "tags": [
      "Linux Mint",
      "Cinnamon DE",
      "GTK Themes",
      "Plank Dock"
    ],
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

// =================================================================================
// 🟢 TECH STACK
// =================================================================================
export const TECH_STACK: TechItem[] = [
  { name: "JavaScript", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "Django", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Prisma", category: "Database" },
  { name: "GraphQL", category: "Backend" },
  { name: "Docker", category: "Tools" },
  { name: "Git", category: "Tools" },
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
