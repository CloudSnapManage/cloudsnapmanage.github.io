
export interface Project {
  title: string;
  description: string;
  tags: string[];
  category?: ProjectCategory;
  codeUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  pypiUrl?: string;
  status?: string;
  image?: string;
}

export type ProjectCategory =
  | 'Web Applications'
  | 'Desktop Applications'
  | 'Developer Tools'
  | 'Linux & Open Source'
  | 'AI & Automation'
  | 'Experimental Projects';

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface TechItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'AI & Automation' | 'Tools & Environment';
}

export interface CustomSection {
  id: string;
  title: string;
  icon?: string;
  items: Project[];
}

export interface HeroData {
  name: string;
  title: string;
  greeting: string;
  bio: string;
  image?: string;
}

export interface OpenSourceFocus {
  title: string;
  description: string;
  areas: string[];
  githubUrl: string;
}

export interface AdminCredentials {
  email: string;
  passwordHash: string;
}
