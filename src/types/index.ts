export type NavItem = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  gradient: string;
};

export type Experience = {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};
