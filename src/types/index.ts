export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  gradient: string;
};

export type Skill = {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  current: boolean;
};

export type NavLink = {
  label: string;
  href: string;
};
